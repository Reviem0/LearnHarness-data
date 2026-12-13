/** Contracts shared by the Git Sync frontend and backend. Browser-safe: no Node imports. */

export const PLUGIN_ID = "git-sync";
/** Plugin notification topic carrying a full GitSyncStatus snapshot. */
export const STATUS_TOPIC = "status";

/** Device-local settings: <plugin data>/settings.json (excluded from sync). */
export interface GitSyncSettings {
	version: 1;
	/** Remote URL as git understands it; "" = not configured. */
	remoteUrl: string;
	/** Branch name used locally and on the remote. */
	branch: string;
	/** Startup sync + commit/push 30 s after each settled turn. */
	autoSync: boolean;
}

export const DEFAULT_SETTINGS: GitSyncSettings = { version: 1, remoteUrl: "", branch: "main", autoSync: true };

export interface SyncConflict {
	/** Data-folder-relative path with forward slashes. */
	path: string;
	reason: string;
}

export interface PendingReload {
	/** Number of working-tree files a sync changed. */
	files: number;
	at: string;
	/** True when a pulled change touched plugins/<id>/dist/ or plugins-state.json: needs a restart. */
	pluginCodeChanged: boolean;
}

export type SyncResult =
	| "ok"        // committed/merged/pushed (or nothing to do)
	| "conflict"  // stopped: unmergeable files, nothing written; auto-sync paused
	| "deferred"  // safe-apply precondition failed (file changed, ledger rewrite not quiet); retry later
	| "busy"      // refused/postponed: a turn, compaction or job is running
	| "error";    // git or filesystem failure

/** Device-local status: <plugin data>/status.json (excluded from sync). */
export interface GitSyncStatus {
	version: 1;
	configured: boolean;
	syncing: boolean;
	lastAttemptAt?: string;
	lastSuccessAt?: string;
	result?: SyncResult;
	message?: string;
	conflicts: SyncConflict[];
	warnings: string[];
	/** Auto-sync paused by an unresolved conflict; cleared by a successful manual sync. */
	paused: boolean;
	/** Commits HEAD has that origin/<branch> lacks, and vice versa, after the last sync. */
	ahead?: number;
	behind?: number;
	/** Absolute path of the git executable in use, when found. */
	gitBinary?: string;
	pendingReload: PendingReload | null;
}

export const EMPTY_STATUS: GitSyncStatus = {
	version: 1, configured: false, syncing: false, conflicts: [], warnings: [], paused: false, pendingReload: null,
};

/** Frontend → backend operations (ctx.call). Inputs/outputs: */
export interface GitSyncOperations {
	/** → GitSyncState */
	getState: undefined;
	/** Partial<Pick<GitSyncSettings, "remoteUrl" | "branch" | "autoSync">> → GitSyncSettings (throws on invalid) */
	setSettings: Partial<Pick<GitSyncSettings, "remoteUrl" | "branch" | "autoSync">>;
	/** → GitSyncStatus (resolves with the outcome; does not throw for conflict/busy/error results) */
	syncNow: undefined;
	/** → GitSyncStatus with pendingReload cleared */
	acknowledgeReload: undefined;
}

export interface GitSyncState {
	/** null when settings.json is unreadable/newer; settingsError then explains. */
	settings: GitSyncSettings | null;
	settingsError?: string;
	status: GitSyncStatus;
}

export function parseSettings(value: unknown): GitSyncSettings {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Settings must be an object");
	const v = value as Record<string, unknown>;
	if (v.version !== 1) throw new Error(`Unsupported settings version ${String(v.version)}`);
	if (typeof v.remoteUrl !== "string" || /[\r\n\0]/.test(v.remoteUrl)) throw new Error("Remote URL must be a single-line string");
	// A leading "-" would be parsed by git as an option, not a URL.
	if (v.remoteUrl.trim().startsWith("-")) throw new Error("Remote URL must not start with '-'");
	if (typeof v.branch !== "string" || !isPlausibleBranch(v.branch)) throw new Error("Invalid branch name");
	if (typeof v.autoSync !== "boolean") throw new Error("autoSync must be a boolean");
	return { version: 1, remoteUrl: v.remoteUrl.trim(), branch: v.branch, autoSync: v.autoSync };
}

/** Cheap client-side check; the backend additionally runs `git check-ref-format --branch`. */
export function isPlausibleBranch(name: string): boolean {
	return name.length > 0 && name.length <= 200 && !/[\s~^:?*[\\\0]|\.\.|@\{|^[-/.]|[/.]$|\.lock$|\/\//.test(name);
}
