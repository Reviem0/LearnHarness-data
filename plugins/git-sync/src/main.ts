import type { PluginFrontendContext, PluginSettingsRow } from "learnharness-plugin-api";
import {
	STATUS_TOPIC, isPlausibleBranch,
	type GitSyncSettings, type GitSyncState, type GitSyncStatus, type SyncResult,
} from "./shared.ts";

function el<K extends keyof HTMLElementTagNameMap>(doc: Document, tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
	const node = doc.createElement(tag);
	if (className) node.className = className;
	if (text !== undefined) node.textContent = text;
	return node;
}

const SYNC_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>';
const RELOAD_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>';

const RESULT_LABEL: Record<SyncResult, string> = {
	ok: "succeeded",
	conflict: "stopped on conflicts",
	deferred: "postponed (data changed during sync; will retry)",
	busy: "postponed (a turn, compaction or job is running)",
	error: "failed",
};

const message = (error: unknown) => error instanceof Error ? error.message : String(error);
const when = (iso: string | undefined) => {
	if (!iso) return "never";
	const date = new Date(iso);
	return Number.isNaN(date.getTime()) ? iso : date.toLocaleString();
};
/** Inline-code a path for Markdown without letting a backtick break out. */
const code = (text: string) => `\`${text.replace(/`/g, "'")}\``;
/** Plain text in Markdown: neutralize characters that would change structure. */
const plain = (text: string) => text.replace(/([\\`*_[\]<>#|])/g, "\\$1").replace(/\r?\n/g, " ");

function isStatus(value: unknown): value is GitSyncStatus {
	const v = value as Record<string, unknown> | null;
	return !!v && typeof v === "object" && v.version === 1 && Array.isArray(v.conflicts) && Array.isArray(v.warnings);
}

export function statusMarkdown(status: GitSyncStatus, branch: string): string {
	if (!status.configured) return "**Not configured.** Enter a remote URL, then press Sync now.";
	const parts: string[] = [];
	if (!status.gitBinary && status.result === "error") {
		parts.push(`**Git not available.** ${plain(status.message ?? "The git executable could not be found.")}`);
	} else {
		const head = status.syncing ? "**Syncing…**" : `Last sync: ${when(status.lastAttemptAt)}${status.result ? ` — ${RESULT_LABEL[status.result]}` : ""}`;
		parts.push(head);
		if (status.message) parts.push(plain(status.message));
		const counts: string[] = [];
		if (typeof status.ahead === "number" && typeof status.behind === "number") counts.push(`Ahead ${status.ahead} / behind ${status.behind}`);
		counts.push(`Last successful sync: ${when(status.lastSuccessAt)}`);
		parts.push(counts.join(" · "));
	}
	if (status.conflicts.length) {
		const n = status.conflicts.length;
		parts.push(`**Sync stopped — ${n} conflicting file${n === 1 ? "" : "s"}**`);
		parts.push(status.conflicts.map(c => `- ${code(c.path)} — ${plain(c.reason)}`).join("\n"));
		parts.push(`Automatic sync is paused. To resolve: close LearnHarness, open a terminal in the data folder, run ${code(`git merge --allow-unrelated-histories origin/${branch}`)}, fix the listed files, then ${code("git add -A")} and ${code("git commit")}, reopen LearnHarness and press **Sync now**.`);
	} else if (status.paused) {
		parts.push("Automatic sync is paused until a manual **Sync now** succeeds.");
	}
	if (status.warnings.length) parts.push(status.warnings.map(w => `- ${plain(w)}`).join("\n"));
	if (status.pendingReload) {
		const n = status.pendingReload.files;
		parts.push(`Synced ${n} file${n === 1 ? "" : "s"} from the remote — use **Reload synced data** in the sidebar.`);
		if (status.pendingReload.pluginCodeChanged) parts.push("Plugin code or plugin enablement changed: restart LearnHarness to load it.");
	}
	return parts.join("\n\n");
}

function mountSettings(ctx: PluginFrontendContext, container: HTMLElement, signal: AbortSignal, statusFeed: StatusFeed): () => void {
	const doc = container.ownerDocument;
	const root = el(doc, "div", "lh-git-sync-settings");
	container.append(root);
	const statusHost = el(doc, "div", "lh-git-sync-status");
	const buttonHost = el(doc, "div", "lh-git-sync-row");
	const rowsHost = el(doc, "div");
	const errorLine = el(doc, "p", "lh-git-sync-error");
	root.append(statusHost, buttonHost, rowsHost, errorLine);

	let settings: GitSyncSettings | null = null;
	let status: GitSyncStatus | null = null;
	let inFlight = false;
	let rows: ReturnType<PluginFrontendContext["ui"]["mountSettingsRows"]> | null = null;

	const statusMd = ctx.ui.mountMarkdown(statusHost, { text: "Loading sync status…" }, { signal });
	const button = ctx.ui.mountButton(buttonHost, {
		label: "Sync now", icon: SYNC_ICON, variant: "outline", size: "sm",
		onClick: async () => {
			inFlight = true;
			render();
			try { showStatus(await ctx.call<GitSyncStatus>("syncNow")); }
			catch (error) { if (!signal.aborted) errorLine.textContent = `Sync failed: ${message(error)}`; }
			finally { inFlight = false; render(); }
		},
	}, { signal });

	const rowsFor = (s: GitSyncSettings): PluginSettingsRow[] => [
		{
			key: "remoteUrl", type: "text", label: "Remote URL", value: s.remoteUrl,
			description: "Uses your system git credentials (Git Credential Manager, SSH keys); nothing is stored by this plugin. Leave empty to turn syncing off.",
			validate: v => /[\r\n\0]/.test(v) ? "The remote URL must be a single line" : undefined,
			onChange: async v => { await save({ remoteUrl: v.trim() }); },
		},
		{
			key: "branch", type: "text", label: "Branch", value: s.branch,
			validate: v => isPlausibleBranch(v) ? undefined : "Not a valid branch name",
			onChange: async v => { await save({ branch: v }); },
		},
		{
			key: "autoSync", type: "toggle", label: "Automatic sync", value: s.autoSync,
			description: "Sync when LearnHarness starts and 30 seconds after each finished turn, whenever no turn, compaction or background job is running.",
			onChange: async v => { await save({ autoSync: v }); },
		},
	];

	function render() {
		if (signal.aborted) return;
		if (status) statusMd.update({ text: statusMarkdown(status, settings?.branch ?? "main") });
		const busy = inFlight || !!status?.syncing;
		button.update({ label: busy ? "Syncing…" : "Sync now", disabled: busy || !settings || !status?.configured });
	}
	function showStatus(next: GitSyncStatus) {
		if (signal.aborted) return;
		status = next;
		render();
	}
	function apply(state: GitSyncState) {
		if (signal.aborted) return;
		settings = state.settings;
		errorLine.textContent = state.settingsError ? `Settings file could not be read and will not be overwritten: ${state.settingsError}` : "";
		if (!settings) { rows?.dispose(); rows = null; }
		else if (rows) rows.update({ rows: rowsFor(settings) });
		else rows = ctx.ui.mountSettingsRows(rowsHost, { rows: rowsFor(settings) }, { signal });
		showStatus(state.status);
	}
	async function save(patch: Partial<Pick<GitSyncSettings, "remoteUrl" | "branch" | "autoSync">>) {
		const next = await ctx.call<GitSyncSettings>("setSettings", patch);
		if (signal.aborted) return;
		settings = next;
		rows?.update({ rows: rowsFor(next) });
		// configured/status may change with the remote URL; refetch the authoritative state.
		load();
	}
	function load() {
		ctx.call<GitSyncState>("getState").then(apply, error => {
			if (!signal.aborted) errorLine.textContent = `Could not load Git Sync state: ${message(error)}`;
		});
	}

	const unsubscribe = statusFeed.subscribe(showStatus);
	signal.addEventListener("abort", unsubscribe, { once: true });
	load();
	return () => { unsubscribe(); container.replaceChildren(); };
}

type ToastKind = "ok" | "error";
const TOAST_HOST_ID = "lh-git-sync-toasts";
const OK_TOAST_MS = 4_000;

/** Small corner notice. The plugin UI has no toast widget, so this is plain DOM styled by styles.css.
 * Success notices fade on their own; errors stay until dismissed. */
function showToast(kind: ToastKind, title: string, detail: string | undefined, onDetails?: () => void): () => void {
	const doc = window.document;
	let host = doc.getElementById(TOAST_HOST_ID);
	if (!host) {
		host = el(doc, "div", "lh-git-sync-toasts");
		host.id = TOAST_HOST_ID;
		doc.body.append(host);
	}
	const toast = el(doc, "div", `lh-git-sync-toast lh-git-sync-toast-${kind}`);
	toast.setAttribute("role", kind === "error" ? "alert" : "status");
	const body = el(doc, "div", "lh-git-sync-toast-body");
	body.append(el(doc, "strong", "lh-git-sync-toast-title", title));
	if (detail) body.append(el(doc, "span", "lh-git-sync-toast-detail", detail));
	toast.append(body);
	let timer: ReturnType<typeof setTimeout> | undefined;
	const dismiss = () => {
		clearTimeout(timer);
		toast.remove();
		if (host && !host.childElementCount) host.remove();
	};
	if (onDetails) {
		const details = el(doc, "button", "lh-git-sync-toast-action", "Details");
		details.type = "button";
		details.addEventListener("click", () => { dismiss(); onDetails(); });
		toast.append(details);
	}
	const close = el(doc, "button", "lh-git-sync-toast-close", "\u00d7");
	close.type = "button";
	close.setAttribute("aria-label", "Dismiss");
	close.addEventListener("click", dismiss);
	toast.append(close);
	host.append(toast);
	if (kind === "ok") timer = setTimeout(dismiss, OK_TOAST_MS);
	return dismiss;
}

interface StatusFeed {
	subscribe(listener: (status: GitSyncStatus) => void): () => void;
}

export function activate(ctx: PluginFrontendContext) {
	const listeners = new Set<(status: GitSyncStatus) => void>();
	let reloadPlacement: (() => void) | null = null;
	let generation = 0;

	// Announce each finished sync once. The first snapshot a window sees is an old result: don't
	// announce it, unless a sync was seen starting first (then its result is new).
	let announcedAttempt: string | undefined;
	let seeded = false;
	let sawSyncing = false;
	const toasts = new Set<() => void>();
	const toast = (kind: ToastKind, title: string, detail?: string) => {
		const dismiss = showToast(kind, title, detail, kind === "error" ? () => ctx.app.openSettings() : undefined);
		toasts.add(dismiss);
	};
	const announce = (status: GitSyncStatus) => {
		if (status.syncing) { sawSyncing = true; return; }
		if (!status.lastAttemptAt) return;
		if (!seeded) {
			seeded = true;
			if (!sawSyncing) { announcedAttempt = status.lastAttemptAt; return; }
		}
		if (status.lastAttemptAt === announcedAttempt) return;
		announcedAttempt = status.lastAttemptAt;
		switch (status.result) {
			case "ok":
				toast("ok", "Sync complete", status.message);
				break;
			case "error":
				toast("error", "Sync failed", status.message ?? "Git Sync could not finish.");
				break;
			case "conflict": {
				const n = status.conflicts.length;
				toast("error", "Sync stopped on conflicts", `${n} conflicting file${n === 1 ? "" : "s"}. Automatic sync is paused.`);
				break;
			}
			// busy/deferred: postponed, not finished; retried automatically.
		}
	};

	const publish = (status: GitSyncStatus) => {
		if (ctx.signal.aborted) return;
		announce(status);
		if (status.pendingReload && !reloadPlacement) {
			reloadPlacement = ctx.placeAction({ id: "reload-synced-sidebar", actionId: "reload-synced", location: "sidebar" });
		} else if (!status.pendingReload && reloadPlacement) {
			reloadPlacement();
			reloadPlacement = null;
		}
		for (const listener of listeners) {
			try { listener(status); } catch (error) { console.error("[git-sync] status listener failed:", error); }
		}
	};
	const refetch = () => {
		const mine = ++generation;
		ctx.call<GitSyncState>("getState").then(
			state => { if (mine === generation) publish(state.status); },
			error => console.warn("[git-sync] could not load status:", error),
		);
	};
	const feed: StatusFeed = {
		subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
	};

	ctx.registerAction({
		id: "sync-now", name: "Sync now", icon: SYNC_ICON,
		async run() {
			const status = await ctx.call<GitSyncStatus>("syncNow");
			generation++; // a newer snapshot than any in-flight refetch
			publish(status);
			// ok/error/conflict are announced by a toast; only report postponements here.
			if (status.result === "busy" || status.result === "deferred") throw new Error(status.message ?? "Sync did not complete");
		},
	});
	ctx.placeAction({ id: "sync-now-sidebar", actionId: "sync-now", location: "sidebar" });

	ctx.registerAction({
		id: "reload-synced", name: "Reload synced data", icon: RELOAD_ICON,
		async run() {
			await ctx.call<GitSyncStatus>("acknowledgeReload");
			window.location.reload();
		},
	});

	ctx.onNotification(event => {
		if (event.topic !== STATUS_TOPIC || !isStatus(event.data)) return;
		generation++;
		publish(event.data);
	});
	ctx.onResync(refetch);
	ctx.registerSettings((container, signal) => mountSettings(ctx, container, signal, feed));
	ctx.cleanup(() => {
		listeners.clear(); reloadPlacement?.(); reloadPlacement = null;
		for (const dismiss of toasts) dismiss();
		toasts.clear();
	});
	refetch();
}
