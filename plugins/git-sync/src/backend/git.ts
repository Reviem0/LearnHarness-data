import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";

/** Non-interactive git process plumbing. Every call is bounded by a timeout,
 * never prompts, and runs with hooks/signing/CRLF conversion disabled. */

export interface GitFound {
	binary: string;
	version: string;
}

export interface GitRunOptions {
	input?: Buffer | string;
	env?: Record<string, string>;
	timeoutMs?: number;
	allowFail?: boolean;
}

export interface GitRunResult {
	code: number;
	stdout: Buffer;
	stderr: string;
}

export interface Git {
	readonly binary: string;
	readonly cwd: string;
	run(args: string[], options?: GitRunOptions): Promise<GitRunResult>;
}

export const LOCAL_TIMEOUT_MS = 30_000;
export const NETWORK_TIMEOUT_MS = 120_000;
const NETWORK = new Set(["fetch", "push", "ls-remote", "clone", "pull"]);

const STRIPPED_ENV = new Set([
	"GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_OBJECT_DIRECTORY", "GIT_ALTERNATE_OBJECT_DIRECTORIES",
	"GIT_CEILING_DIRECTORIES", "GIT_NAMESPACE", "GIT_PREFIX",
]);

export function gitEnv(base: NodeJS.ProcessEnv, extra?: Record<string, string>): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [key, value] of Object.entries(base)) {
		if (value !== undefined && !STRIPPED_ENV.has(key.toUpperCase())) out[key] = value;
	}
	out.GIT_TERMINAL_PROMPT = "0";
	out.GCM_INTERACTIVE = "never";
	out.LC_ALL = "C";
	out.LANG = "C";
	const has = (name: string) => Object.keys(out).some(k => k.toUpperCase() === name);
	if (!has("GIT_SSH_COMMAND") && !has("GIT_SSH")) out.GIT_SSH_COMMAND = "ssh -o BatchMode=yes";
	return { ...out, ...extra };
}

/** Candidate git executables in lookup order. */
export function gitCandidates(env: Record<string, string | undefined>, platform: NodeJS.Platform = process.platform): string[] {
	const name = platform === "win32" ? "git.exe" : "git";
	const pathVar = Object.entries(env).find(([k]) => k.toUpperCase() === "PATH")?.[1] ?? "";
	const sep = platform === "win32" ? ";" : ":";
	const join = platform === "win32" ? path.win32.join : path.posix.join;
	const out: string[] = pathVar.split(sep).filter(Boolean).map(dir => join(dir.replace(/^"|"$/g, ""), name));
	const envOf = (key: string) => Object.entries(env).find(([k]) => k.toUpperCase() === key.toUpperCase())?.[1];
	if (platform === "win32") {
		for (const key of ["ProgramFiles", "ProgramFiles(x86)"]) {
			const dir = envOf(key);
			if (dir) out.push(path.win32.join(dir, "Git", "cmd", "git.exe"));
		}
		const local = envOf("LOCALAPPDATA");
		if (local) out.push(path.win32.join(local, "Programs", "Git", "cmd", "git.exe"));
	} else if (platform === "darwin") {
		out.push("/opt/homebrew/bin/git", "/usr/local/bin/git", "/usr/bin/git");
	} else {
		out.push("/usr/bin/git", "/usr/local/bin/git");
	}
	return [...new Set(out)];
}

let cached: GitFound | null | undefined;

/** First candidate that exists and answers `--version`. Cached for the process. */
export function findGit(env: Record<string, string | undefined> = process.env, platform: NodeJS.Platform = process.platform, refresh = false): GitFound | null {
	if (cached !== undefined && !refresh) return cached;
	cached = null;
	for (const candidate of gitCandidates(env, platform)) {
		try {
			if (!fs.statSync(candidate).isFile()) continue;
		} catch { continue; }
		const result = spawnSync(candidate, ["--version"], { windowsHide: true, timeout: 10_000, encoding: "utf8" });
		if (result.status === 0 && /^git version /.test(result.stdout)) {
			cached = { binary: candidate, version: result.stdout.trim().replace(/^git version /, "") };
			break;
		}
	}
	return cached;
}

function killTree(child: ChildProcess): void {
	if (child.pid === undefined || child.exitCode !== null) return;
	try {
		if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { windowsHide: true });
		else process.kill(-child.pid, "SIGKILL");
	} catch {
		child.kill("SIGKILL");
	}
}

export function createGit(options: { binary: string; cwd: string; hooksDir: string }): Git {
	const prefix = [
		"-c", "core.autocrlf=false", "-c", "core.safecrlf=false", "-c", "core.quotepath=false",
		"-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", "-c", `core.hooksPath=${options.hooksDir}`,
		"-c", "core.fsmonitor=false",
	];
	return {
		binary: options.binary,
		cwd: options.cwd,
		run(args, runOptions = {}) {
			const sub = args[0] ?? "";
			const timeoutMs = runOptions.timeoutMs ?? (NETWORK.has(sub) ? NETWORK_TIMEOUT_MS : LOCAL_TIMEOUT_MS);
			return new Promise((resolve, reject) => {
				const child = spawn(options.binary, [...prefix, ...args], {
					cwd: options.cwd,
					env: gitEnv(process.env, runOptions.env),
					windowsHide: true,
					detached: process.platform !== "win32",
					stdio: "pipe",
				});
				const out: Buffer[] = [];
				const err: Buffer[] = [];
				let timedOut = false;
				child.stdout.on("data", (d: Buffer) => out.push(d));
				child.stderr.on("data", (d: Buffer) => err.push(d));
				child.stdin.on("error", () => { /* process exited early; reported via close */ });
				if (runOptions.input !== undefined) child.stdin.end(runOptions.input);
				else child.stdin.end();
				const timer = setTimeout(() => { timedOut = true; killTree(child); }, timeoutMs);
				child.once("error", error => { clearTimeout(timer); reject(error); });
				child.once("close", code => {
					clearTimeout(timer);
					const stderr = Buffer.concat(err).toString("utf8");
					if (timedOut) { reject(new Error(`git ${sub} timed out`)); return; }
					const result = { code: code ?? -1, stdout: Buffer.concat(out), stderr };
					if (result.code !== 0 && !runOptions.allowFail) {
						reject(new Error(`git ${sub} failed (exit ${result.code}): ${stderr.trim() || result.stdout.toString("utf8").trim()}`));
						return;
					}
					resolve(result);
				});
			});
		},
	};
}

/** Read many blobs with one `git cat-file --batch` process. Missing objects are omitted. */
export async function catFileBatch(git: Git, shas: Iterable<string>): Promise<Map<string, Buffer>> {
	const list = [...new Set(shas)];
	const result = new Map<string, Buffer>();
	if (list.length === 0) return result;
	const { stdout } = await git.run(["cat-file", "--batch"], { input: `${list.join("\n")}\n` });
	let offset = 0;
	while (offset < stdout.length) {
		const newline = stdout.indexOf(0x0a, offset);
		if (newline < 0) break;
		const header = stdout.subarray(offset, newline).toString("utf8");
		offset = newline + 1;
		const parts = header.split(" ");
		if (parts[1] === "missing") continue;
		const size = Number(parts[2]);
		if (!parts[0] || !Number.isFinite(size)) throw new Error(`Unexpected cat-file output: ${header}`);
		result.set(parts[0], Buffer.from(stdout.subarray(offset, offset + size)));
		offset += size + 1;
	}
	return result;
}
