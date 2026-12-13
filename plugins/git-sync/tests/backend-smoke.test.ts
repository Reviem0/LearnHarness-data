import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import { createRequire } from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import { after, before, describe, it } from "node:test";
import { findGit } from "../src/backend/git.ts";
import type { GitSyncState, GitSyncStatus } from "../src/shared.ts";

/** Executes the BUILT dist/backend.cjs (run `npm run build` first) against a stub host context. */

const found = findGit();
if (!found) throw new Error("git is required for these tests");
const GIT = found.binary;
const bundle = path.join(import.meta.dirname, "..", "dist", "backend.cjs");
const require = createRequire(import.meta.url);

type Handler = (input?: unknown) => unknown;
interface Session { id: string; busy: boolean; compacting: boolean }

let root: string;
before(() => { root = fs.mkdtempSync(path.join(os.tmpdir(), "git-sync-smoke-")); });
after(() => { fs.rmSync(root, { recursive: true, force: true }); });

function put(dir: string, rel: string, content: string) {
	const file = path.join(dir, ...rel.split("/"));
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
}

describe("built backend bundle", { timeout: 60_000 }, () => {
	it("activates, handles operations, syncs and cleans up", async () => {
		assert.ok(fs.existsSync(bundle), "dist/backend.cjs missing: run npm run build");
		const data = path.join(root, "data");
		const remote = path.join(root, "remote.git");
		fs.mkdirSync(data, { recursive: true });
		execFileSync(GIT, ["init", "--bare", "-q", "-b", "main", remote]);

		const sessions: Session[] = [{ id: "chat_1", busy: false, compacting: false }];
		const handlers = new Map<string, Handler>();
		const listeners = new Set<(event: { type: string }) => void>();
		const emissions: { topic: string; data: unknown }[] = [];
		const disposers: (() => unknown)[] = [];
		const controller = new AbortController();
		const ctx = {
			manifest: { apiVersion: 1, id: "git-sync", name: "Git Sync", version: "0.1.0", minAppVersion: "0.7.0" },
			directory: path.join(data, "plugins", "git-sync", "dist"),
			dataDirectory: path.join(data, "plugins", "git-sync", "data"),
			signal: controller.signal,
			cleanup(fn: () => unknown) { disposers.push(fn); },
			learning: {
				directory: data,
				listSessions: () => sessions.map(s => ({ ...s, title: s.id, createdAt: "", updatedAt: "" })),
				getSession: () => null,
				graph: () => ({}),
				readGraphFile: () => null,
			},
			events: {
				on(listener: (event: { type: string }) => void) { listeners.add(listener); return () => listeners.delete(listener); },
				emit(topic: string, payload?: unknown) { emissions.push({ topic, data: payload }); },
			},
			handle(name: string, fn: Handler) { handlers.set(name, fn); return () => handlers.delete(name); },
		};

		const mod = require(bundle) as { activate(ctx: unknown): unknown };
		const returned = await mod.activate(ctx);
		if (typeof returned === "function") disposers.push(returned as () => unknown);
		const call = async <T>(name: string, input?: unknown): Promise<T> => {
			const fn = handlers.get(name);
			assert.ok(fn, `handler ${name} registered`);
			return await fn(input) as T;
		};
		for (const name of ["getState", "setSettings", "syncNow", "acknowledgeReload"]) assert.ok(handlers.has(name), name);

		// Not configured; the startup auto-sync request is a no-op without a remote.
		const initial = await call<GitSyncState>("getState");
		assert.equal(initial.status.configured, false);
		assert.equal(initial.settings?.remoteUrl, "");
		assert.equal(initial.status.gitBinary, GIT);
		assert.equal(fs.existsSync(path.join(data, ".git")), false, "no repo before configuration");

		await assert.rejects(call("setSettings", { branch: "bad..branch" }), /branch/i);
		await assert.rejects(call("setSettings", { remoteUrl: "-x" }), /must not start with '-'/);
		await assert.rejects(call("setSettings", { bogus: 1 }), /Unknown setting/);

		const saved = await call<{ remoteUrl: string; branch: string }>("setSettings", { remoteUrl: remote, branch: "main" });
		assert.equal(saved.remoteUrl, remote);
		assert.equal((await call<GitSyncState>("getState")).status.configured, true);
		assert.equal(fs.existsSync(path.join(data, ".git")), false, "saving settings does not trigger a sync");

		put(data, "chats/a.json", JSON.stringify({ id: "a", updatedAt: "2026-01-01T00:00:00Z" }));
		put(data, "graph/nodes.jsonl", '{"id":"n1"}\n');
		const ok = await call<GitSyncStatus>("syncNow");
		assert.equal(ok.result, "ok", ok.message);
		assert.equal(ok.syncing, false);
		assert.ok(ok.lastSuccessAt);
		const remoteTree = execFileSync(GIT, ["ls-tree", "-r", "--name-only", "main"], { cwd: remote, encoding: "utf8" }).split("\n").filter(Boolean).sort();
		assert.deepEqual(remoteTree, ["chats/a.json", "graph/nodes.jsonl"], "plugin data stays device-local");

		// Busy: refused without running.
		const headBefore = execFileSync(GIT, ["rev-parse", "HEAD"], { cwd: data, encoding: "utf8" }).trim();
		put(data, "chats/b.json", JSON.stringify({ id: "b", updatedAt: "2026-01-02T00:00:00Z" }));
		sessions[0]!.busy = true;
		const busy = await call<GitSyncStatus>("syncNow");
		assert.equal(busy.result, "busy");
		assert.equal(execFileSync(GIT, ["rev-parse", "HEAD"], { cwd: data, encoding: "utf8" }).trim(), headBefore, "nothing committed while busy");
		sessions[0]!.busy = false;

		// A running job file also counts as busy.
		put(data, "jobs/job_1.json", JSON.stringify({ id: "job_1", status: "running" }));
		assert.equal((await call<GitSyncStatus>("syncNow")).result, "busy");
		fs.rmSync(path.join(data, "jobs"), { recursive: true });

		// acknowledgeReload clears pendingReload (seed one through the status file the backend owns).
		const acked = await call<GitSyncStatus>("acknowledgeReload");
		assert.equal(acked.pendingReload, null);

		assert.ok(emissions.length > 0);
		assert.ok(emissions.every(e => e.topic === "status"), "all emissions use the status topic");
		const last = emissions.at(-1)!.data as GitSyncStatus;
		assert.equal(last.version, 1);

		// Deactivate: abort + cleanups; later events must not schedule work.
		controller.abort();
		for (const dispose of disposers.reverse()) await dispose();
		assert.equal(listeners.size, 0, "event listener unsubscribed");
	});

	it("records pendingReload when a sync pulls files", async () => {
		const a = path.join(root, "A"), b = path.join(root, "B");
		const remote = path.join(root, "remote2.git");
		execFileSync(GIT, ["init", "--bare", "-q", "-b", "main", remote]);
		const mk = (data: string) => {
			fs.mkdirSync(data, { recursive: true });
			const handlers = new Map<string, Handler>();
			const disposers: (() => unknown)[] = [];
			const controller = new AbortController();
			const ctx = {
				manifest: {}, directory: "", dataDirectory: path.join(data, "plugins", "git-sync", "data"), signal: controller.signal,
				cleanup(fn: () => unknown) { disposers.push(fn); },
				learning: { directory: data, listSessions: () => [], getSession: () => null, graph: () => ({}), readGraphFile: () => null },
				events: { on() { return () => undefined; }, emit() { /* ignore */ } },
				handle(name: string, fn: Handler) { handlers.set(name, fn); return () => handlers.delete(name); },
			};
			return { ctx, handlers, disposers, controller };
		};
		const mod = require(bundle) as { activate(ctx: unknown): unknown };
		const hostA = mk(a), hostB = mk(b);
		await mod.activate(hostA.ctx);
		await mod.activate(hostB.ctx);
		await hostA.handlers.get("setSettings")!({ remoteUrl: remote });
		await hostB.handlers.get("setSettings")!({ remoteUrl: remote });
		put(a, "chats/x.json", JSON.stringify({ id: "x", updatedAt: "2026-01-01T00:00:00Z" }));
		assert.equal((await hostA.handlers.get("syncNow")!() as GitSyncStatus).result, "ok");
		const pulled = await hostB.handlers.get("syncNow")!() as GitSyncStatus;
		assert.equal(pulled.result, "ok", pulled.message);
		assert.deepEqual(pulled.pendingReload && { files: pulled.pendingReload.files, plugin: pulled.pendingReload.pluginCodeChanged }, { files: 1, plugin: false });
		assert.ok(fs.existsSync(path.join(b, "chats", "x.json")));
		const cleared = await hostB.handlers.get("acknowledgeReload")!() as GitSyncStatus;
		assert.equal(cleared.pendingReload, null);
		for (const host of [hostA, hostB]) { host.controller.abort(); for (const d of host.disposers.reverse()) await d(); }
	});
});
