/**
 * The manimgx adapter: locate the CLI, probe it, and run `inspect` /
 * `render` as guarded subprocesses. An injectable seam (ManimgxApi), so
 * tests never spawn Python.
 *
 * Guardrails on EVERY spawn (defense in depth, not a sandbox):
 *  - cwd is the job's own fresh temp directory;
 *  - the environment is an allowlist (no API keys, no LH_* variables);
 *  - a wall-clock timeout kills the whole process tree, as does the job's
 *    abort signal;
 *  - one manimgx process at a time app-wide (GPU-bound work, FIFO).
 */

import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { ManimgxStatus } from "../shared.ts";

export interface ProcessRun {
	exitCode: number | null;
	stdout: string;
	stderr: string;
	timedOut: boolean;
}

export interface InspectRun extends ProcessRun {
	/** Storyboard sheet PNGs, in order (sheet 1, sheet 2, …). */
	sheets: Buffer[];
}

export interface RenderRun extends ProcessRun {
	/** The MP4 the render wrote, when it exists. */
	file?: string;
}

export interface ManimgxApi {
	/** The cached status (sync; per-turn tool composition reads this). */
	status(): ManimgxStatus;
	/** Probe now when never probed, when forced, or when the last probe
	 *  failed more than a minute ago (an install while the app runs lands). */
	ensureProbed(force?: boolean): Promise<ManimgxStatus>;
	inspect(opts: { dir: string; file: string; times?: string[]; timeoutMs: number; signal?: AbortSignal }): Promise<InspectRun>;
	render(opts: {
		dir: string;
		file: string;
		scene: string;
		width: number;
		height: number;
		fps: number;
		timeoutMs: number;
		signal?: AbortSignal;
	}): Promise<RenderRun>;
}

// ─── pure helpers (exported for tests) ──────────────────────────────────────

/** Environment names a manimgx subprocess may inherit (case-insensitive:
 *  Windows env names are). Everything else — provider keys, LH_* — drops. */
const ENV_ALLOWLIST = new Set([
	"PATH",
	"PATHEXT",
	"SYSTEMROOT",
	"SYSTEMDRIVE",
	"WINDIR",
	"COMSPEC",
	"OS",
	"PROCESSOR_ARCHITECTURE",
	"NUMBER_OF_PROCESSORS",
	"PROGRAMDATA",
	"PROGRAMFILES",
	"TEMP",
	"TMP",
	"TMPDIR",
	"HOME",
	"USERPROFILE",
	"HOMEDRIVE",
	"HOMEPATH",
	"LOCALAPPDATA",
	"APPDATA",
	"LANG",
	"LC_ALL",
	"LC_CTYPE",
	"XDG_RUNTIME_DIR",
	"XDG_CACHE_HOME",
	"XDG_DATA_HOME",
	"DISPLAY",
	"WAYLAND_DISPLAY",
	"VK_ICD_FILENAMES",
]);

export function manimgxSpawnEnv(env: Record<string, string | undefined>): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [key, value] of Object.entries(env)) {
		if (value !== undefined && ENV_ALLOWLIST.has(key.toUpperCase())) out[key] = value;
	}
	out.PYTHONDONTWRITEBYTECODE = "1";
	out.PYTHONNOUSERSITE = "1";
	// Verified on Windows (manimgx 0.1.1): without this, Python writes the
	// timeline's en-dash in the console codepage (cp1252 0x96), which decodes
	// as U+FFFD in our UTF-8 read.
	out.PYTHONIOENCODING = "utf-8";
	return out;
}

/** Where to look for the executable: PATH, then uv's default tool bin
 *  directory (packaged Electron starts with a minimal PATH). */
export function manimgxCandidates(
	env: Record<string, string | undefined>,
	platform: NodeJS.Platform = process.platform,
	home: string = os.homedir(),
): string[] {
	const names = platform === "win32" ? ["manimgx.exe"] : ["manimgx"];
	const pathVar = Object.entries(env).find(([k]) => k.toUpperCase() === "PATH")?.[1] ?? "";
	const dirs = pathVar.split(platform === "win32" ? ";" : ":").filter(Boolean);
	dirs.push(path.join(home, ".local", "bin"));
	const seen = new Set<string>();
	const out: string[] = [];
	for (const dir of dirs) {
		for (const name of names) {
			const candidate = path.join(dir, name);
			if (!seen.has(candidate)) {
				seen.add(candidate);
				out.push(candidate);
			}
		}
	}
	return out;
}

/** The MP4's duration in seconds from its movie header (mvhd), or null. */
export function mp4DurationSec(bytes: Buffer): number | null {
	const at = bytes.indexOf("mvhd", 0, "latin1");
	if (at < 4 || at + 32 > bytes.length) return null;
	const version = bytes.readUInt8(at + 4);
	if (version === 0) {
		const timescale = bytes.readUInt32BE(at + 16);
		const duration = bytes.readUInt32BE(at + 20);
		return timescale > 0 ? duration / timescale : null;
	}
	if (version === 1) {
		const timescale = bytes.readUInt32BE(at + 24);
		const duration = Number(bytes.readBigUInt64BE(at + 28));
		return timescale > 0 ? duration / timescale : null;
	}
	return null;
}

/** Storyboard sheet files in `dir`, sheet order (base name, then -2, -3 …).
 *  Anchored: `render` also writes `<Scene>.storyboard.png` beside the
 *  video, which is not an inspect sheet. */
export function storyboardFiles(entries: string[]): string[] {
	const sheet = (name: string): number | null => {
		const m = /^storyboard(?:-(\d+))?\.png$/i.exec(name);
		return m ? (m[1] ? Number(m[1]) : 1) : null;
	};
	return entries.filter((e) => sheet(e) !== null).sort((a, b) => sheet(a)! - sheet(b)!);
}

/** The scene's total duration from inspect/render stdout's first line
 *  ("scene.py: Clean, 3.50 s, 3 plays" / "Clean.mp4  3.50 s, 1280x720 …"),
 *  or null when absent (e.g. the scene raised before finishing). */
export function inspectDurationSec(stdout: string): number | null {
	const first = stdout.split("\n").find((l) => l.trim())?.trim() ?? "";
	const m = /(?:^|[\s,])(\d+(?:\.\d+)?) s\b/.exec(first);
	return m ? Number(m[1]) : null;
}

/** True when inspect stdout reports layout problems ("layout: 2 problems").
 *  Distinguishes them from a Python error, which also exits 1 and may
 *  still leave a partial storyboard. */
export function reportsLayoutProblems(stdout: string): boolean {
	return /^layout: \d+ problems?\b/m.test(stdout);
}

// ─── process plumbing ───────────────────────────────────────────────────────

function killTree(child: ChildProcess): void {
	if (child.pid === undefined || child.exitCode !== null) return;
	try {
		if (process.platform === "win32") {
			spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true });
		} else {
			process.kill(-child.pid, "SIGKILL");
		}
	} catch {
		child.kill("SIGKILL");
	}
}

const OUTPUT_CAP = 64 * 1024;

function run(binary: string, args: string[], cwd: string, timeoutMs: number, signal?: AbortSignal): Promise<ProcessRun> {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(abortError());
			return;
		}
		const child = spawn(binary, args, {
			cwd,
			env: manimgxSpawnEnv(process.env) as NodeJS.ProcessEnv,
			windowsHide: true,
			detached: process.platform !== "win32", // own process group → killTree reaches children
			stdio: "pipe",
		});
		child.stdin.end();
		let stdout = "";
		let stderr = "";
		let timedOut = false;
		let aborted = false;
		child.stdout.on("data", (d: Buffer) => {
			if (stdout.length < OUTPUT_CAP) stdout += d.toString("utf8");
		});
		child.stderr.on("data", (d: Buffer) => {
			if (stderr.length < OUTPUT_CAP) stderr += d.toString("utf8");
		});
		const timer = setTimeout(() => {
			timedOut = true;
			killTree(child);
		}, timeoutMs);
		const onAbort = () => {
			aborted = true;
			killTree(child);
		};
		signal?.addEventListener("abort", onAbort, { once: true });
		child.once("error", (err) => {
			clearTimeout(timer);
			signal?.removeEventListener("abort", onAbort);
			reject(err);
		});
		child.once("close", (code) => {
			clearTimeout(timer);
			signal?.removeEventListener("abort", onAbort);
			if (aborted) {
				reject(abortError());
				return;
			}
			resolve({ exitCode: code, stdout: stdout.slice(0, OUTPUT_CAP), stderr: stderr.slice(0, OUTPUT_CAP), timedOut });
		});
	});
}

function abortError(): Error {
	const err = new Error("aborted");
	err.name = "AbortError";
	return err;
}

/** One manimgx process app-wide (FIFO): each call waits for the previous.
 *  Module scope: the backend module stays cached until server restart, so
 *  every activation shares this one queue. */
let queueTail: Promise<unknown> = Promise.resolve();
function exclusive<T>(task: () => Promise<T>): Promise<T> {
	const next = queueTail.then(task, task);
	queueTail = next.catch(() => undefined);
	return next;
}

// ─── the production adapter ─────────────────────────────────────────────────

const RETRY_UNAVAILABLE_MS = 60_000;
const PROBE_TIMEOUT_MS = 30_000;

export function createManimgxApi(): ManimgxApi {
	let cached: ManimgxStatus | null = null;
	let probedAt = 0;
	let inflight: Promise<ManimgxStatus> | null = null;

	function locate(): string | null {
		for (const candidate of manimgxCandidates(process.env)) {
			try {
				if (fs.statSync(candidate).isFile()) return candidate;
			} catch {
				/* next */
			}
		}
		return null;
	}

	async function probe(): Promise<ManimgxStatus> {
		const binary = locate();
		if (!binary) return { available: false, reason: "manimgx was not found on PATH or in ~/.local/bin" };
		try {
			const result = await run(binary, ["--version"], os.tmpdir(), PROBE_TIMEOUT_MS);
			const version = (result.stdout || result.stderr).trim().split("\n")[0]?.trim();
			if (result.exitCode === 0) return { available: true, binary, ...(version ? { version } : {}) };
			return { available: false, binary, reason: `manimgx --version failed${result.timedOut ? " (timed out)" : ""}: ${(result.stderr || result.stdout).trim().slice(0, 300)}` };
		} catch (err) {
			return { available: false, binary, reason: `manimgx could not start: ${err instanceof Error ? err.message : String(err)}` };
		}
	}

	function binaryOrThrow(): string {
		if (!cached?.available || !cached.binary) throw new Error(cached?.reason ?? "manimgx is not available");
		return cached.binary;
	}

	return {
		status: () => cached ?? { available: false, reason: "manimgx has not been checked yet" },
		ensureProbed(force = false) {
			const stale = !cached || force || (!cached.available && Date.now() - probedAt > RETRY_UNAVAILABLE_MS);
			if (!stale) return Promise.resolve(cached!);
			inflight ??= probe().then((status) => {
				cached = status;
				probedAt = Date.now();
				inflight = null;
				return status;
			});
			return inflight;
		},
		inspect({ dir, file, times, timeoutMs, signal }) {
			return exclusive(async () => {
				const binary = binaryOrThrow();
				for (const old of storyboardFiles(fs.readdirSync(dir))) fs.rmSync(path.join(dir, old), { force: true });
				const args = ["inspect", file, "-o", "storyboard.png"];
				if (times && times.length > 0) args.push("-t", times.join(","));
				const result = await run(binary, args, dir, timeoutMs, signal);
				const sheets = storyboardFiles(fs.readdirSync(dir)).map((name) => fs.readFileSync(path.join(dir, name)));
				return { ...result, sheets };
			});
		},
		render({ dir, file, scene, width, height, fps, timeoutMs, signal }) {
			return exclusive(async () => {
				const binary = binaryOrThrow();
				const expected = path.join(dir, `${scene}.mp4`);
				fs.rmSync(expected, { force: true });
				const result = await run(binary, ["render", file, scene, "-r", `${width}x${height}`, "--fps", String(fps)], dir, timeoutMs, signal);
				const found = fs.existsSync(expected)
					? expected
					: fs.readdirSync(dir).filter((e) => e.endsWith(".mp4")).map((e) => path.join(dir, e))[0];
				return { ...result, ...(found ? { file: found } : {}) };
			});
		},
	};
}
