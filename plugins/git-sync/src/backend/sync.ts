import { randomUUID } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import type { SyncConflict, SyncResult } from "../shared.ts";
import { catFileBatch, type Git } from "./git.ts";
import { classify, resolveBothChanged } from "./merge.ts";

/**
 * The sync engine (approved plan): commit local state, fetch, compute a per-path
 * merge without touching the working tree, then apply it append-safely and only
 * when every precondition holds. Conflict markers are never written into live files.
 */

export interface SyncOutcome {
	result: SyncResult;
	message: string;
	conflicts: SyncConflict[];
	warnings: string[];
	appliedFiles: number;
	pluginCodeChanged: boolean;
	ahead?: number;
	behind?: number;
}

export interface SyncEngineOptions {
	dataDir: string;
	git: Git;
	hostname: string;
	/** Data-relative plugin data folder of Git Sync itself, e.g. "plugins/git-sync/data". */
	pluginDataRel: string;
	isBusy(): boolean;
	ledgerRewriteAllowed(): boolean;
	/** Where first-join backups go: <backupRoot>/join-backup/<time>/<path>. Defaults to
	 * the plugin data folder (dataDir/pluginDataRel), which is excluded from sync. */
	backupRoot?: string;
}

interface Entry { mode: string; sha: string }
type TreeMap = Map<string, Entry>;

const ZERO = "0000000000000000000000000000000000000000";
const MAX_ATTEMPTS = 3;
const SECRET_NAME = /^(auth\.json|.*credentials.*\.json|\.env.*)$/i;
const SKIP_DIR = new Set(["node_modules", ".sdk", ".git"]);

export const EXCLUDE_HEADER = "# managed by the Git Sync plugin";

export function excludeLines(pluginDataRel: string): string[] {
	return [
		EXCLUDE_HEADER,
		"/debug/",
		"/model-catalog.json",
		"*.tmp-*",
		"node_modules/",
		".sdk/",
		`/${pluginDataRel.replace(/^\/+|\/+$/g, "")}/`,
		"auth.json",
		"*credentials*.json",
		".env*",
	];
}

function sameEntry(a: Entry | undefined, b: Entry | undefined): boolean {
	if (!a || !b) return a === b;
	return a.sha === b.sha && a.mode === b.mode;
}

function readCurrent(file: string): Buffer | null {
	try { return fs.readFileSync(file); }
	catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
		throw error;
	}
}

function sameBytes(a: Buffer | null, b: Buffer | null): boolean {
	if (a === null || b === null) return a === b;
	return a.equals(b);
}

function sleepSync(ms: number): void {
	Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function writeFileAtomic(file: string, content: Buffer): void {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	const temp = `${file}.tmp-gitsync-${randomUUID()}`;
	fs.writeFileSync(temp, content);
	for (let attempt = 0; ; attempt++) {
		try { fs.renameSync(temp, file); return; }
		catch (error) {
			const code = (error as NodeJS.ErrnoException).code;
			if (attempt < 10 && (code === "EPERM" || code === "EBUSY" || code === "EACCES")) { sleepSync(50 * (attempt + 1)); continue; }
			try { fs.rmSync(temp, { force: true }); } catch { /* best effort */ }
			throw error;
		}
	}
}

/** A job record the host may still act on: running, or with a pending delivery.
 * Unreadable records are treated as unsettled too. */
export function isUnsettledJob(content: Buffer): boolean {
	try {
		const job = JSON.parse(content.toString("utf8")) as unknown;
		if (!job || typeof job !== "object" || Array.isArray(job)) return true;
		const v = job as { status?: unknown; delivery?: { status?: unknown } | null };
		return v.status === "running" || v.delivery?.status === "pending";
	} catch {
		return true;
	}
}

type Op =
	| { path: string; kind: "append"; data: Buffer }
	| { path: string; kind: "write"; data: Buffer }
	| { path: string; kind: "delete" };

export function createSyncEngine(options: SyncEngineOptions) {
	const { dataDir, git, hostname } = options;
	const pluginDataRel = options.pluginDataRel.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
	const gitDir = path.join(dataDir, ".git");
	const abs = (rel: string) => path.join(dataDir, ...rel.split("/"));
	const backupRoot = options.backupRoot ?? abs(pluginDataRel);

	async function revParse(ref: string): Promise<string | null> {
		const r = await git.run(["rev-parse", "-q", "--verify", `${ref}^{commit}`], { allowFail: true });
		return r.code === 0 ? r.stdout.toString("utf8").trim() : null;
	}

	async function ensureRepo(remoteUrl: string, branch: string): Promise<void> {
		if (!fs.existsSync(gitDir)) await git.run(["init", "-q", "-b", branch]);
		await git.run(["config", "user.name", `LearnHarness (${hostname})`]);
		await git.run(["config", "user.email", "git-sync@localhost"]);
		await git.run(["config", "core.autocrlf", "false"]);
		const info = path.join(gitDir, "info");
		fs.mkdirSync(info, { recursive: true });
		fs.writeFileSync(path.join(info, "attributes"), "* -text\n");
		fs.writeFileSync(path.join(info, "exclude"), `${excludeLines(pluginDataRel).join("\n")}\n`);
		const current = await git.run(["remote", "get-url", "origin"], { allowFail: true });
		if (current.code !== 0) await git.run(["remote", "add", "origin", remoteUrl]);
		else if (current.stdout.toString("utf8").trim() !== remoteUrl) await git.run(["remote", "set-url", "origin", remoteUrl]);
		const symbolic = await git.run(["symbolic-ref", "-q", "HEAD"], { allowFail: true });
		const want = `refs/heads/${branch}`;
		if (symbolic.code !== 0 || symbolic.stdout.toString("utf8").trim() !== want) {
			const head = await revParse("HEAD");
			if (head && !(await revParse(want))) await git.run(["update-ref", want, head]);
			await git.run(["symbolic-ref", "HEAD", want]);
		}
		fs.rmSync(path.join(gitDir, "git-sync-merge.index"), { force: true });
	}

	function nestedRepos(): string[] {
		const plugins = path.join(dataDir, "plugins");
		let names: string[];
		try { names = fs.readdirSync(plugins); } catch { return []; }
		const out: string[] = [];
		for (const name of names.sort()) {
			try {
				const stat = fs.lstatSync(path.join(plugins, name));
				if (!stat.isDirectory()) continue;
				fs.lstatSync(path.join(plugins, name, ".git"));
				out.push(name);
			} catch { /* not nested */ }
		}
		return out;
	}

	/** Files under plugins/<id>/dist and plugins/<id>/data that must be force-included. */
	function forceIncludedFiles(): string[] {
		const plugins = path.join(dataDir, "plugins");
		let names: string[];
		try { names = fs.readdirSync(plugins); } catch { return []; }
		const out: string[] = [];
		const walk = (rel: string) => {
			let entries: fs.Dirent[];
			try { entries = fs.readdirSync(abs(rel), { withFileTypes: true }); } catch { return; }
			for (const entry of entries) {
				const child = `${rel}/${entry.name}`;
				if (child === pluginDataRel || child.startsWith(`${pluginDataRel}/`)) continue;
				if (entry.isSymbolicLink()) continue;
				if (entry.isDirectory()) { if (!SKIP_DIR.has(entry.name)) walk(child); continue; }
				if (!entry.isFile()) continue;
				if (entry.name.includes(".tmp-") || SECRET_NAME.test(entry.name) || /[\n\r]/.test(child)) continue;
				out.push(child);
			}
		};
		for (const name of names.sort()) {
			try { if (!fs.lstatSync(path.join(plugins, name)).isDirectory()) continue; } catch { continue; }
			for (const sub of ["dist", "data"]) {
				const rel = `plugins/${name}/${sub}`;
				if (rel === pluginDataRel) continue;
				try { if (!fs.lstatSync(abs(rel)).isDirectory()) continue; } catch { continue; }
				walk(rel);
			}
		}
		return out;
	}

	async function stageAndCommit(nested: string[]): Promise<void> {
		await git.run(["add", "-A", "--", ".", ...nested.map(name => `:(exclude)plugins/${name}`)]);
		const files = forceIncludedFiles();
		if (files.length) {
			const hashed = (await git.run(["hash-object", "-w", "--stdin-paths"], { input: `${files.join("\n")}\n` })).stdout.toString("utf8").trim().split("\n");
			if (hashed.length !== files.length) throw new Error("hash-object returned an unexpected number of hashes");
			const info = files.map((file, i) => `100644 ${hashed[i]}\t${file}\0`).join("");
			await git.run(["update-index", "-z", "--add", "--index-info"], { input: info });
		}
		const wanted = new Set(files);
		const tracked = (await git.run(["ls-files", "-z", "--", "plugins"])).stdout.toString("utf8").split("\0").filter(Boolean);
		const stale = tracked.filter(file => /^plugins\/[^/]+\/(dist|data)\//.test(file) && !wanted.has(file)
			&& (nested.some(n => file.startsWith(`plugins/${n}/`)) || !fs.existsSync(abs(file)) || file.startsWith(`${pluginDataRel}/`)));
		if (stale.length) await git.run(["update-index", "-z", "--force-remove", "--stdin"], { input: `${stale.join("\0")}\0` });
		const head = await revParse("HEAD");
		await holdBackUnsettledJobs(head);
		let changed: boolean;
		if (head) changed = (await git.run(["diff", "--cached", "--quiet"], { allowFail: true })).code === 1;
		else changed = (await git.run(["ls-files", "-z"])).stdout.length > 0;
		if (changed) await git.run(["commit", "--no-verify", "-q", "-m", `Sync from ${hostname}`]);
	}

	/** Never commit job records the host may still run or deliver: the receiving device's
	 * stale-job sweep would re-run them or deliver their result a second time. The index
	 * entry goes back to HEAD's version (or out of the index); the worktree is untouched. */
	async function holdBackUnsettledJobs(head: string | null): Promise<void> {
		const staged = (await git.run(["ls-files", "-z", "--", "jobs"])).stdout.toString("utf8").split("\0")
			.filter(p => /^jobs\/[^/]+\.json$/.test(p));
		const held: string[] = [];
		for (const p of staged) {
			const current = readCurrent(abs(p));
			if (current !== null && isUnsettledJob(current)) held.push(p);
		}
		if (!held.length) return;
		const headTree = await tree(head);
		const restore = held.filter(p => headTree.has(p));
		const remove = held.filter(p => !headTree.has(p));
		if (restore.length) {
			const info = restore.map(p => { const e = headTree.get(p)!; return `${e.mode} ${e.sha}\t${p}\0`; }).join("");
			await git.run(["update-index", "-z", "--index-info"], { input: info });
		}
		if (remove.length) await git.run(["update-index", "-z", "--force-remove", "--stdin"], { input: `${remove.join("\0")}\0` });
	}

	async function fetch(branch: string): Promise<string | null> {
		const tracking = `refs/remotes/origin/${branch}`;
		const r = await git.run(["fetch", "--no-tags", "origin", `+refs/heads/${branch}:${tracking}`], { allowFail: true });
		if (r.code !== 0) {
			if (/couldn't find remote ref/i.test(r.stderr)) {
				await git.run(["update-ref", "-d", tracking], { allowFail: true });
				return null;
			}
			throw new Error(`git fetch failed: ${r.stderr.trim()}`);
		}
		return revParse(tracking);
	}

	async function tree(commit: string | null): Promise<TreeMap> {
		const map: TreeMap = new Map();
		if (!commit) return map;
		const out = (await git.run(["ls-tree", "-r", "-z", "--full-tree", commit])).stdout.toString("utf8");
		for (const record of out.split("\0")) {
			if (!record) continue;
			const tab = record.indexOf("\t");
			const [mode, type, sha] = record.slice(0, tab).split(" ");
			if (type !== "blob" || !mode || !sha) continue;
			map.set(record.slice(tab + 1), { mode, sha });
		}
		return map;
	}

	function changedPaths(base: TreeMap, side: TreeMap): Set<string> {
		const out = new Set<string>();
		for (const [p, e] of side) if (!sameEntry(base.get(p), e)) out.add(p);
		for (const p of base.keys()) if (!side.has(p)) out.add(p);
		return out;
	}

	async function hashContent(content: Buffer): Promise<string> {
		return (await git.run(["hash-object", "-w", "--stdin"], { input: content })).stdout.toString("utf8").trim();
	}

	/** One attempt: returns an outcome, or "rejected" when the push must be retried. */
	async function attempt(remoteUrl: string, branch: string, warnings: string[]): Promise<SyncOutcome | "rejected"> {
		await ensureRepo(remoteUrl, branch);
		const nested = nestedRepos();
		for (const name of nested) {
			const warning = `plugins/${name} has its own .git: only its dist/ and data/ are synced`;
			if (!warnings.includes(warning)) warnings.push(warning);
		}
		await stageAndCommit(nested);
		const theirs = await fetch(branch);
		const ours = await revParse("HEAD");

		let appliedFiles = 0;
		let pluginCodeChanged = false;
		let merged = false;
		if (theirs && theirs !== ours) {
			let base: string | null = null;
			let mode: "none" | "ff" | "merge";
			if (!ours) mode = "ff";
			else {
				const mb = await git.run(["merge-base", ours, theirs], { allowFail: true });
				if (mb.code === 0) base = mb.stdout.toString("utf8").trim();
				else if (mb.code !== 1) throw new Error(`git merge-base failed: ${mb.stderr.trim()}`);
				mode = base === theirs ? "none" : base === ours ? "ff" : "merge";
			}
			if (mode !== "none") {
				const result = await integrate(ours, theirs, base, mode, branch);
				if ("result" in result) {
					return { ...result, warnings };
				}
				appliedFiles = result.applied;
				pluginCodeChanged = result.pluginCodeChanged;
				if (result.joinWarning && !warnings.includes(result.joinWarning)) warnings.push(result.joinWarning);
				merged = true;
			}
		}

		const head = await revParse("HEAD");
		const tracking = await revParse(`refs/remotes/origin/${branch}`);
		let pushed = false;
		if (head && head !== tracking) {
			const push = await git.run(["push", "--porcelain", "origin", `HEAD:refs/heads/${branch}`], { allowFail: true });
			const text = `${push.stdout.toString("utf8")}\n${push.stderr}`;
			if (push.code !== 0) {
				if (/\[rejected\]|non-fast-forward|fetch first/i.test(text)) return "rejected";
				throw new Error(`git push failed: ${push.stderr.trim() || push.stdout.toString("utf8").trim()}`);
			}
			pushed = true;
		}
		const counts = await aheadBehind(branch);
		const parts: string[] = [];
		if (merged) parts.push(appliedFiles ? `Updated ${appliedFiles} file${appliedFiles === 1 ? "" : "s"} from remote` : "Merged remote history");
		if (pushed) parts.push("pushed");
		const message = parts.length ? `${parts.join(", ").replace(/^./, c => c.toUpperCase())}.` : head ? "Already up to date." : "Nothing to sync yet.";
		return { result: "ok", message, conflicts: [], warnings, appliedFiles, pluginCodeChanged, ...counts };
	}

	async function aheadBehind(branch: string): Promise<{ ahead?: number; behind?: number }> {
		const head = await revParse("HEAD");
		const tracking = await revParse(`refs/remotes/origin/${branch}`);
		if (!head || !tracking) return {};
		const r = await git.run(["rev-list", "--left-right", "--count", `HEAD...refs/remotes/origin/${branch}`], { allowFail: true });
		if (r.code !== 0) return {};
		const [ahead, behind] = r.stdout.toString("utf8").trim().split(/\s+/).map(Number);
		return Number.isFinite(ahead) && Number.isFinite(behind) ? { ahead, behind } : {};
	}

	/** Compute, precheck and apply. Returns applied counts, or a stopping outcome. */
	async function integrate(ours: string | null, theirs: string, base: string | null, mode: "ff" | "merge", branch: string)
		: Promise<{ applied: number; pluginCodeChanged: boolean; joinWarning?: string } | Omit<SyncOutcome, "warnings">> {
		const [baseTree, oursTree, theirsTree] = await Promise.all([tree(base), tree(ours), tree(theirs)]);
		const oursChanged = changedPaths(baseTree, oursTree);
		const theirsChanged = changedPaths(baseTree, theirsTree);

		const bothChanged = [...theirsChanged].filter(p => oursChanged.has(p) && !sameEntry(oursTree.get(p), theirsTree.get(p)));
		const blobs = await catFileBatch(git, bothChanged.flatMap(p => [baseTree.get(p)?.sha, oursTree.get(p)?.sha, theirsTree.get(p)?.sha]).filter((s): s is string => !!s));
		const blob = (e: Entry | undefined): Buffer | null => {
			if (!e) return null;
			const b = blobs.get(e.sha);
			if (!b) throw new Error(`Missing object ${e.sha}`);
			return b;
		};

		/** path → new entry (null = delete), only where it differs from ours. */
		const target = new Map<string, Entry | null>();
		const conflicts: SyncConflict[] = [];
		// First join (no shared history): differing strict files take the remote version,
		// and this device's copy is backed up first (approved rule). Never with a merge base.
		const firstJoin = mode === "merge" && base === null;
		const joinBackups: string[] = [];
		for (const p of [...theirsChanged].sort()) {
			const t = theirsTree.get(p);
			if (!oursChanged.has(p)) { target.set(p, t ?? null); continue; }
			if (sameEntry(oursTree.get(p), t)) continue;
			const o = oursTree.get(p);
			const resolution = resolveBothChanged(p, blob(baseTree.get(p)), blob(o), blob(t));
			if (!resolution.ok) {
				if (firstJoin && classify(p) === "strict") {
					if (o) joinBackups.push(p);
					target.set(p, t ?? null);
					continue;
				}
				conflicts.push({ path: p, reason: resolution.reason });
				continue;
			}
			if (resolution.content === null) { if (o) target.set(p, null); continue; }
			const oursBytes = blob(o);
			if (oursBytes && oursBytes.equals(resolution.content)) continue;
			const sha = await hashContent(resolution.content);
			target.set(p, { mode: o?.mode ?? t?.mode ?? "100644", sha });
		}
		for (const [p, e] of [...target]) if (sameEntry(oursTree.get(p), e ?? undefined)) target.delete(p);
		if (conflicts.length) {
			return {
				result: "conflict",
				message: `Sync stopped: ${conflicts.length} file${conflicts.length === 1 ? "" : "s"} changed on both devices and could not be merged. Nothing was changed locally.`,
				conflicts, appliedFiles: 0, pluginCodeChanged: false,
			};
		}

		let newCommit: string;
		if (mode === "ff") newCommit = theirs;
		else {
			const indexFile = path.join(gitDir, "git-sync-merge.index");
			const env = { GIT_INDEX_FILE: indexFile };
			try {
				await git.run(["read-tree", ours!], { env });
				if (target.size) {
					const info = [...target].map(([p, e]) => e ? `${e.mode} ${e.sha}\t${p}\0` : `0 ${ZERO}\t${p}\0`).join("");
					await git.run(["update-index", "-z", "--index-info"], { env, input: info });
				}
				const treeSha = (await git.run(["write-tree"], { env })).stdout.toString("utf8").trim();
				newCommit = (await git.run(["commit-tree", treeSha, "-p", ours!, "-p", theirs, "-m", `Merge ${branch} from remote into ${hostname}`])).stdout.toString("utf8").trim();
			} finally {
				fs.rmSync(indexFile, { force: true });
			}
		}

		// ── precheck everything, then write ──
		const contents = await catFileBatch(git, [...target].flatMap(([p, e]) => [oursTree.get(p)?.sha, e?.sha]).filter((s): s is string => !!s));
		const bytes = (e: Entry | null | undefined): Buffer | null => {
			if (!e) return null;
			const b = contents.get(e.sha);
			if (!b) throw new Error(`Missing object ${e.sha}`);
			return b;
		};
		const ops: Op[] = [];
		const defer = (p: string, why: string) => ({
			result: "deferred" as const, message: `Sync postponed: ${p} ${why}. It will be retried.`,
			conflicts: [], appliedFiles: 0, pluginCodeChanged: false,
		});
		for (const [p, e] of target) {
			const oursBytes = bytes(oursTree.get(p));
			const next = bytes(e);
			let current: Buffer | null;
			try { current = readCurrent(abs(p)); }
			catch (error) { return defer(p, `could not be read (${(error as Error).message})`); }
			if (classify(p) === "ledger") {
				const cur = current ?? Buffer.alloc(0);
				const prefix = oursBytes ?? Buffer.alloc(0);
				if (cur.length < prefix.length || !cur.subarray(0, prefix.length).equals(prefix)) return defer(p, "changed since the last commit");
				if (next && next.length >= prefix.length && next.subarray(0, prefix.length).equals(prefix)) {
					let data: Buffer = Buffer.from(next.subarray(prefix.length));
					if (cur.length > 0 && cur[cur.length - 1] !== 0x0a && data.length > 0) data = Buffer.concat([Buffer.from("\n"), data]);
					ops.push({ path: p, kind: "append", data });
					continue;
				}
				if (!cur.equals(prefix) || (current === null) !== (oursBytes === null)) return defer(p, "changed since the last commit");
				if (!options.ledgerRewriteAllowed()) return defer(p, "needs a rewrite and is waiting for 60 s without learning activity");
				ops.push(next ? { path: p, kind: "write", data: next } : { path: p, kind: "delete" });
				continue;
			}
			if (!sameBytes(current, oursBytes)) return defer(p, "changed since the last commit");
			ops.push(next ? { path: p, kind: "write", data: next } : { path: p, kind: "delete" });
		}

		if (options.isBusy()) {
			return { result: "busy", message: "A turn, compaction or background job started; sync will retry.", conflicts: [], appliedFiles: 0, pluginCodeChanged: false };
		}
		let joinWarning: string | undefined;
		if (joinBackups.length) {
			const dir = path.join(backupRoot, "join-backup", new Date().toISOString().replace(/:/g, "-"));
			for (const p of joinBackups) {
				const file = path.join(dir, ...p.split("/"));
				fs.mkdirSync(path.dirname(file), { recursive: true });
				fs.writeFileSync(file, bytes(oursTree.get(p))!);
			}
			const n = joinBackups.length;
			joinWarning = `First join: kept the remote version of ${n} file${n === 1 ? "" : "s"}; this device's copies were saved in ${dir}`;
		}
		for (const op of ops) {
			const file = abs(op.path);
			if (op.kind === "append") {
				fs.mkdirSync(path.dirname(file), { recursive: true });
				fs.appendFileSync(file, op.data);
			} else if (op.kind === "write") writeFileAtomic(file, op.data);
			else fs.rmSync(file, { force: true });
		}
		await git.run(["update-ref", "-m", "git-sync", "HEAD", newCommit, ours ?? ZERO]);
		await git.run(["reset", "-q"]);
		return {
			applied: ops.length,
			pluginCodeChanged: ops.some(op => /^plugins\/[^/]+\/dist\//.test(op.path) || op.path === "plugins-state.json"),
			joinWarning,
		};
	}

	return {
		async sync(settings: { remoteUrl: string; branch: string }): Promise<SyncOutcome> {
			const warnings: string[] = [];
			try {
				if (!settings.remoteUrl) return { result: "error", message: "No remote URL is configured.", conflicts: [], warnings, appliedFiles: 0, pluginCodeChanged: false };
				for (let i = 0; i < MAX_ATTEMPTS; i++) {
					const outcome = await attempt(settings.remoteUrl, settings.branch, warnings);
					if (outcome !== "rejected") return outcome;
				}
				return { result: "error", message: `The remote kept moving: push was rejected ${MAX_ATTEMPTS} times. Try again.`, conflicts: [], warnings, appliedFiles: 0, pluginCodeChanged: false };
			} catch (error) {
				return { result: "error", message: error instanceof Error ? error.message : String(error), conflicts: [], warnings, appliedFiles: 0, pluginCodeChanged: false };
			}
		},
	};
}
export type SyncEngine = ReturnType<typeof createSyncEngine>;
