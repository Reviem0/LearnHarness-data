import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { PluginBackendContext } from "learnharness-plugin-api";
import { STATUS_TOPIC, parseSettings, type GitSyncSettings, type GitSyncState, type GitSyncStatus } from "./shared.ts";
import { createGit, findGit, type Git } from "./backend/git.ts";
import { createSettingsStore, createStatusStore } from "./backend/store.ts";
import { createSyncEngine, type SyncOutcome } from "./backend/sync.ts";

const TURN_DEBOUNCE_MS = 30_000;
const BUSY_RECHECK_MS = 30_000;
const RETRY_MS = 60_000;
const QUIET_MS = 60_000;
const SETTING_KEYS = new Set(["remoteUrl", "branch", "autoSync"]);
const BUSY_MESSAGE = "A turn, compaction or background job is running. Try again when it finishes.";
const NO_GIT_MESSAGE = "git was not found. Install Git and restart LearnHarness.";

export async function activate(ctx: PluginBackendContext) {
	const dataDir = ctx.learning.directory;
	const pluginDataRel = path.relative(dataDir, ctx.dataDirectory).split(path.sep).join("/");
	const hooksDir = path.join(ctx.dataDirectory, "empty-hooks");
	fs.mkdirSync(hooksDir, { recursive: true });
	const settingsStore = createSettingsStore(ctx.dataDirectory);
	const statusStore = createStatusStore(ctx.dataDirectory);
	const found = findGit();
	const git: Git | null = found ? createGit({ binary: found.binary, cwd: dataDir, hooksDir }) : null;

	let lastActivityAt = Date.now();
	const isBusy = (): boolean => {
		try { if (ctx.learning.listSessions().some(s => s.busy || s.compacting)) return true; }
		catch { return true; }
		const jobs = path.join(dataDir, "jobs");
		let names: string[];
		try { names = fs.readdirSync(jobs); } catch { return false; }
		for (const name of names) {
			if (!name.endsWith(".json")) continue;
			try {
				const job = JSON.parse(fs.readFileSync(path.join(jobs, name), "utf8")) as { status?: unknown };
				if (job?.status === "running") return true;
			} catch { /* unreadable: ignore */ }
		}
		return false;
	};
	const engine = git ? createSyncEngine({
		dataDir, git, hostname: os.hostname(), pluginDataRel, isBusy, backupRoot: ctx.dataDirectory,
		ledgerRewriteAllowed: () => Date.now() - lastActivityAt >= QUIET_MS,
	}) : null;

	const readSettings = (): GitSyncSettings | null => { try { return settingsStore.read(); } catch { return null; } };

	let status: GitSyncStatus = statusStore.read();
	const publish = (next: GitSyncStatus): GitSyncStatus => {
		status = next;
		try { statusStore.write(status); } catch (error) { console.warn("[git-sync] could not save status:", error); }
		if (!ctx.signal.aborted) ctx.events.emit(STATUS_TOPIC, status);
		return status;
	};
	{
		const settings = readSettings();
		publish({ ...status, syncing: false, configured: !!settings?.remoteUrl, gitBinary: found?.binary });
	}

	// ── single-flight runner ──
	let chain: Promise<unknown> = Promise.resolve();
	function runSync(manual: boolean): Promise<GitSyncStatus> {
		const next = chain.then(() => runOnce(manual));
		chain = next.catch(() => undefined);
		return next;
	}
	async function runOnce(manual: boolean): Promise<GitSyncStatus> {
		if (ctx.signal.aborted) return status;
		const settings = readSettings();
		if (!manual && (!settings?.autoSync || !settings.remoteUrl || status.paused)) return status;
		const now = new Date().toISOString();
		if (!engine || !settings) {
			return publish({
				...status, syncing: false, lastAttemptAt: now, result: "error",
				message: !engine ? NO_GIT_MESSAGE : "Git Sync settings could not be read.",
			});
		}
		if (!settings.remoteUrl) {
			return publish({ ...status, syncing: false, lastAttemptAt: now, result: "error", message: "Set a remote URL first." });
		}
		publish({ ...status, syncing: true });
		let outcome: SyncOutcome;
		try { outcome = await engine.sync({ remoteUrl: settings.remoteUrl, branch: settings.branch }); }
		catch (error) {
			outcome = { result: "error", message: error instanceof Error ? error.message : String(error), conflicts: [], warnings: [], appliedFiles: 0, pluginCodeChanged: false };
		}
		const prev = status.pendingReload;
		const next: GitSyncStatus = {
			...status,
			syncing: false,
			configured: true,
			gitBinary: found?.binary,
			lastAttemptAt: now,
			result: outcome.result,
			message: outcome.message,
			conflicts: outcome.conflicts,
			warnings: outcome.warnings,
			ahead: outcome.ahead,
			behind: outcome.behind,
			paused: outcome.result === "conflict" ? true : outcome.result === "ok" && manual ? false : status.paused,
			pendingReload: outcome.appliedFiles > 0
				? { files: (prev?.files ?? 0) + outcome.appliedFiles, at: new Date().toISOString(), pluginCodeChanged: (prev?.pluginCodeChanged ?? false) || outcome.pluginCodeChanged }
				: prev,
		};
		if (outcome.result === "ok") next.lastSuccessAt = new Date().toISOString();
		publish(next);
		if (!manual && (outcome.result === "deferred" || outcome.result === "busy")) schedule("retry", RETRY_MS);
		return status;
	}

	// ── automatic triggers ──
	const timers = new Map<string, ReturnType<typeof setTimeout>>();
	let autoPending = false;
	function schedule(key: string, ms: number) {
		if (ctx.signal.aborted) return;
		clearTimeout(timers.get(key));
		timers.set(key, setTimeout(() => { timers.delete(key); requestAuto(); }, ms));
	}
	function requestAuto() {
		autoPending = true;
		pumpAuto();
	}
	function pumpAuto() {
		if (!autoPending || ctx.signal.aborted) return;
		const settings = readSettings();
		if (!settings?.autoSync || !settings.remoteUrl || status.paused || !engine) { autoPending = false; return; }
		if (isBusy()) { schedule("busy", BUSY_RECHECK_MS); return; }
		autoPending = false;
		clearTimeout(timers.get("busy"));
		timers.delete("busy");
		void runSync(false).catch(error => console.warn("[git-sync] auto sync failed:", error));
	}
	ctx.cleanup(() => { for (const t of timers.values()) clearTimeout(t); timers.clear(); });

	ctx.cleanup(ctx.events.on(event => {
		switch (event.type) {
			case "turn-started":
			case "activity-changed":
				lastActivityAt = Date.now();
				break;
			case "turn-settled":
				lastActivityAt = Date.now();
				schedule("turn", TURN_DEBOUNCE_MS);
				pumpAuto();
				break;
			case "jobs-changed":
			case "compaction-changed":
				lastActivityAt = Date.now();
				pumpAuto();
				break;
		}
	}));

	requestAuto();

	// ── frontend operations ──
	const state = (): GitSyncState => {
		try { return { settings: settingsStore.read(), status }; }
		catch (error) { return { settings: null, settingsError: error instanceof Error ? error.message : String(error), status }; }
	};
	ctx.handle("getState", () => state());
	ctx.handle("setSettings", async input => {
		if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Settings change must be an object");
		for (const key of Object.keys(input)) if (!SETTING_KEYS.has(key)) throw new Error(`Unknown setting: ${key}`);
		const next = parseSettings({ ...settingsStore.read(), ...(input as object), version: 1 });
		if (git) {
			const check = await git.run(["check-ref-format", "--branch", next.branch], { allowFail: true });
			if (check.code !== 0) throw new Error(`"${next.branch}" is not a valid branch name`);
		}
		const saved = settingsStore.write(next);
		publish({ ...status, configured: saved.remoteUrl !== "" });
		return saved;
	});
	ctx.handle("syncNow", async () => {
		if (isBusy()) {
			return publish({ ...status, lastAttemptAt: new Date().toISOString(), result: "busy", message: BUSY_MESSAGE });
		}
		return runSync(true);
	});
	ctx.handle("acknowledgeReload", () => publish({ ...status, pendingReload: null }));
}
