import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { after, before, describe, it } from "node:test";
import { createGit, findGit } from "../src/backend/git.ts";
import { createSyncEngine } from "../src/backend/sync.ts";

const found = findGit();
if (!found) throw new Error("git is required for these tests");
const GIT = found.binary;
const PLUGIN_DATA = "plugins/git-sync/data";

let root: string;
before(() => { root = fs.mkdtempSync(path.join(os.tmpdir(), "git-sync-test-")); });
after(() => { fs.rmSync(root, { recursive: true, force: true }); });

let counter = 0;
interface World { remote: string; dir(name: string): string }
function world(): World {
	const base = path.join(root, `w${++counter}`);
	fs.mkdirSync(base, { recursive: true });
	const remote = path.join(base, "remote.git");
	execFileSync(GIT, ["init", "--bare", "-q", "-b", "main", remote]);
	return { remote, dir: (name: string) => { const d = path.join(base, name); fs.mkdirSync(d, { recursive: true }); return d; } };
}

function engine(dataDir: string, opts: { busy?: () => boolean; rewrite?: () => boolean; host?: string } = {}) {
	const hooksDir = path.join(path.dirname(dataDir), "hooks");
	fs.mkdirSync(hooksDir, { recursive: true });
	return createSyncEngine({
		dataDir, git: createGit({ binary: GIT, cwd: dataDir, hooksDir }), hostname: opts.host ?? path.basename(dataDir),
		pluginDataRel: PLUGIN_DATA, isBusy: opts.busy ?? (() => false), ledgerRewriteAllowed: opts.rewrite ?? (() => true),
	});
}

function put(dir: string, rel: string, content: string | Buffer) {
	const file = path.join(dir, ...rel.split("/"));
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
}
const read = (dir: string, rel: string) => fs.readFileSync(path.join(dir, ...rel.split("/")), "utf8");
const exists = (dir: string, rel: string) => fs.existsSync(path.join(dir, ...rel.split("/")));
const git = (dir: string, ...args: string[]) => execFileSync(GIT, args, { cwd: dir, encoding: "utf8" }).trim();
const remoteFiles = (remote: string) => git(remote, "ls-tree", "-r", "--name-only", "main").split("\n").filter(Boolean);
const chat = (id: string, updatedAt: string, text = "") => JSON.stringify({ id, updatedAt, messages: [text] }, null, "\t");
const lines = (dir: string, rel: string) => read(dir, rel).split("\n").filter(Boolean);

describe("git sync engine", () => {
	it("pushes the first sync from a device", async () => {
		const w = world();
		const a = w.dir("A");
		put(a, "chats/c1.json", chat("c1", "2026-01-01T00:00:00Z"));
		put(a, "graph/nodes.jsonl", '{"id":"n1"}\n');
		const out = await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.deepEqual(remoteFiles(w.remote).sort(), ["chats/c1.json", "graph/nodes.jsonl"]);
		assert.equal(git(a, "config", "user.email"), "git-sync@localhost");
	});

	it("reports nothing to sync for an empty data folder and empty remote", async () => {
		const w = world();
		const out = await engine(w.dir("A")).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.equal(out.message, "Nothing to sync yet.");
	});

	it("merges a joining device's own data (unrelated histories)", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "graph/nodes.jsonl", '{"id":"n1"}\n{"id":"n2"}\n');
		put(a, "chats/a.json", chat("a", "2026-01-01T00:00:00Z"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		put(b, "graph/nodes.jsonl", '{"id":"n3"}\n');
		put(b, "chats/b.json", chat("b", "2026-01-02T00:00:00Z"));
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.deepEqual(lines(b, "graph/nodes.jsonl"), ['{"id":"n3"}', '{"id":"n1"}', '{"id":"n2"}']);
		assert.ok(exists(b, "chats/a.json") && exists(b, "chats/b.json"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.deepEqual(new Set(lines(a, "graph/nodes.jsonl")), new Set(['{"id":"n1"}', '{"id":"n2"}', '{"id":"n3"}']));
		assert.ok(exists(a, "chats/b.json"));
	});

	it("first join: a differing strict file takes the remote version and backs up the local copy", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "settings.json", '{"x":1}');
		put(a, "chats/a.json", chat("a", "2026-01-01T00:00:00Z"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		put(b, "settings.json", '{"x":2}');
		put(b, "chats/b.json", chat("b", "2026-01-02T00:00:00Z"));
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.equal(read(b, "settings.json"), '{"x":1}');
		assert.ok(exists(b, "chats/a.json") && exists(b, "chats/b.json"));
		const backupRoot = path.join(b, ...PLUGIN_DATA.split("/"), "join-backup");
		const stamps = fs.readdirSync(backupRoot);
		assert.equal(stamps.length, 1);
		assert.doesNotMatch(stamps[0]!, /:/);
		const backupDir = path.join(backupRoot, stamps[0]!);
		assert.equal(fs.readFileSync(path.join(backupDir, "settings.json"), "utf8"), '{"x":2}');
		assert.ok(out.warnings.includes(`First join: kept the remote version of 1 file; this device's copies were saved in ${backupDir}`), out.warnings.join("\n"));
		assert.equal(git(w.remote, "rev-parse", "main"), git(b, "rev-parse", "HEAD"), "pushed");
		assert.ok(!remoteFiles(w.remote).some(f => f.includes("join-backup")), "backup is not synced");
		const back = await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(back.result, "ok", back.message);
		assert.equal(back.warnings.length, 0);
		assert.equal(read(a, "settings.json"), '{"x":1}');
		assert.ok(exists(a, "chats/b.json"));
	});

	it("first join still stops on a newer-rule tie", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z", "a"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "chats/c.json", chat("c", "2026-01-01T00:00:00Z", "b"));
		put(b, "settings.json", '{"x":2}');
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "conflict");
		assert.deepEqual(out.conflicts.map(c => c.path), ["chats/c.json"]);
		assert.equal(read(b, "settings.json"), '{"x":2}', "nothing written");
		assert.equal(exists(path.join(b, ...PLUGIN_DATA.split("/")), "join-backup"), false, "no backup on a stopped sync");
	});

	it("after a join, a strict conflict with a merge base still stops", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "settings.json", '{"x":1}');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "settings.json", '{"x":2}');
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		put(a, "settings.json", '{"x":3}');
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		put(b, "settings.json", '{"x":4}');
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "conflict");
		assert.deepEqual(out.conflicts.map(c => c.path), ["settings.json"]);
		assert.equal(read(b, "settings.json"), '{"x":4}');
	});

	it("resolves a conflict with the README's manual steps", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "settings.json", '{"x":0}\n');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "settings.json", '{"x":1}\n');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "settings.json", '{"x":2}\n');
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "conflict");
		// README step 2, literally (the editor accepts the default merge message).
		const merge = spawnSync(GIT, ["-c", "commit.gpgsign=false", "merge", "--allow-unrelated-histories", "origin/main"], { cwd: b, encoding: "utf8" });
		assert.notEqual(merge.status, 0, "git reports the conflict");
		assert.match(read(b, "settings.json"), /<<<<<<</);
		put(b, "settings.json", '{"x":12}\n');
		git(b, "add", "-A");
		execFileSync(GIT, ["-c", "commit.gpgsign=false", "commit", "-q"], { cwd: b, env: { ...process.env, GIT_EDITOR: "true" } });
		// README step 3.
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.equal(git(w.remote, "rev-parse", "main"), git(b, "rev-parse", "HEAD"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal(read(a, "settings.json"), '{"x":12}\n');
	});

	it("holds back running jobs and jobs with a pending delivery until they settle", async () => {
		const w = world();
		const a = w.dir("A");
		const job = (status: string, delivery?: string) => JSON.stringify({ id: "j", status, updatedAt: "2026-01-01T00:00:00Z", ...(delivery ? { delivery: { kind: "result", status: delivery } } : {}) });
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z"));
		put(a, "jobs/j1.json", job("running"));
		put(a, "jobs/j2.json", job("done", "pending"));
		put(a, "jobs/j3.json", "{not json");
		put(a, "jobs/j4.json", job("done", "delivered"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.deepEqual(remoteFiles(w.remote).sort(), ["chats/c.json", "jobs/j4.json"]);
		assert.equal(read(a, "jobs/j1.json"), job("running"), "worktree untouched");
		put(a, "jobs/j1.json", job("done", "delivered"));
		put(a, "jobs/j4.json", job("running"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.deepEqual(remoteFiles(w.remote).sort(), ["chats/c.json", "jobs/j1.json", "jobs/j4.json"]);
		assert.equal(git(w.remote, "show", "main:jobs/j4.json"), job("done", "delivered"), "j4 keeps its last committed (settled) version");
		assert.equal(git(w.remote, "show", "main:jobs/j1.json"), job("done", "delivered"));
	});

	it("defers a remote change to a held-back job instead of overwriting it", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		const job = (status: string, updatedAt: string) => JSON.stringify({ id: "j", status, updatedAt });
		put(a, "jobs/j.json", job("done", "2026-01-01T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "jobs/j.json", job("done", "2026-01-02T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "jobs/j.json", job("running", "2026-01-03T00:00:00Z"));
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "deferred", out.message);
		assert.match(out.message, /jobs\/j\.json/);
		assert.equal(read(b, "jobs/j.json"), job("running", "2026-01-03T00:00:00Z"));
	});

	it("leaves worktree and HEAD untouched on a strict conflict between synced devices", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "settings.json", '{"x":0}');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "settings.json", '{"x":1}');
		put(a, "chats/new.json", chat("new", "2026-01-01T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "settings.json", '{"x":2}');
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "conflict");
		const head = git(b, "rev-parse", "HEAD");
		assert.equal(git(b, "rev-list", "--parents", "-n", "1", "HEAD").split(" ").length, 2, "HEAD is not a merge");
		assert.equal(read(b, "settings.json"), '{"x":2}');
		assert.equal(exists(b, "chats/new.json"), false);
		assert.notEqual(head, git(b, "rev-parse", "refs/remotes/origin/main"));
	});

	it("merges ledger appends both ways and keeps lines appended during apply", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "graph/nodes.jsonl", '{"id":"n0"}\n');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		fs.appendFileSync(path.join(a, "graph", "nodes.jsonl"), '{"id":"nA"}\n');
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		fs.appendFileSync(path.join(b, "graph", "nodes.jsonl"), '{"id":"nB"}\n');
		let raced = false;
		const out = await engine(b, {
			busy: () => {
				if (!raced) { raced = true; fs.appendFileSync(path.join(b, "graph", "nodes.jsonl"), '{"id":"nX"}\n'); }
				return false;
			},
		}).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.ok(raced);
		assert.deepEqual(new Set(lines(b, "graph/nodes.jsonl")), new Set(['{"id":"n0"}', '{"id":"nB"}', '{"id":"nX"}', '{"id":"nA"}']));
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.deepEqual(new Set(lines(a, "graph/nodes.jsonl")), new Set(['{"id":"n0"}', '{"id":"nA"}', '{"id":"nB"}', '{"id":"nX"}']));
	});

	it("keeps the chat with the newer updatedAt", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z", "base"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "chats/c.json", chat("c", "2026-01-03T00:00:00Z", "from A"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "chats/c.json", chat("c", "2026-01-02T00:00:00Z", "from B"));
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.match(read(b, "chats/c.json"), /from A/);
		// Now B is newer.
		put(b, "chats/c.json", chat("c", "2026-01-05T00:00:00Z", "B again"));
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "chats/c.json", chat("c", "2026-01-04T00:00:00Z", "A again"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.match(read(a, "chats/c.json"), /B again/);
	});

	it("treats an updatedAt tie as a conflict", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z", "base"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "chats/c.json", chat("c", "2026-01-02T00:00:00Z", "A"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "chats/c.json", chat("c", "2026-01-02T00:00:00Z", "B"));
		const out = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "conflict");
		assert.match(read(b, "chats/c.json"), /"B"/);
	});

	it("keeps an edited chat over a deletion on the other device", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c2.json", chat("c2", "2026-01-01T00:00:00Z", "base"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		fs.rmSync(path.join(a, "chats", "c2.json"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		put(b, "chats/c2.json", chat("c2", "2026-01-02T00:00:00Z", "edited"));
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.match(read(b, "chats/c2.json"), /edited/);
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.match(read(a, "chats/c2.json"), /edited/);
	});

	it("defers a ledger rewrite until activity is quiet", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "graph/nodes.jsonl", '{"id":"n1"}\n{"id":"n2"}\n');
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "graph/nodes.jsonl", '{"id":"n2"}\n'); // session deletion rewrites the ledger
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		const deferred = await engine(b, { rewrite: () => false }).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(deferred.result, "deferred");
		assert.match(deferred.message, /graph\/nodes\.jsonl/);
		assert.deepEqual(lines(b, "graph/nodes.jsonl"), ['{"id":"n1"}', '{"id":"n2"}']);
		const ok = await engine(b, { rewrite: () => true }).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(ok.result, "ok", ok.message);
		assert.deepEqual(lines(b, "graph/nodes.jsonl"), ['{"id":"n2"}']);
	});

	it("writes nothing when a turn starts before the apply phase", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "chats/c.json", chat("c", "2026-01-02T00:00:00Z", "A"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		const before = git(b, "rev-parse", "HEAD");
		const out = await engine(b, { busy: () => true }).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "busy");
		assert.match(read(b, "chats/c.json"), /2026-01-01/);
		assert.equal(git(b, "rev-parse", "HEAD"), before);
	});

	it("syncs dist/ and data/ of a nested-repo plugin but not its source", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "plugins/x/src/a.ts", "source");
		put(a, "plugins/x/dist/main.js", "built");
		put(a, "plugins/x/data/d.json", "{}");
		execFileSync(GIT, ["init", "-q"], { cwd: path.join(a, "plugins", "x") });
		const out = await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.deepEqual(out.warnings, ["plugins/x has its own .git: only its dist/ and data/ are synced"]);
		const files = remoteFiles(w.remote);
		assert.ok(files.includes("plugins/x/dist/main.js") && files.includes("plugins/x/data/d.json"));
		assert.ok(!files.some(f => f.startsWith("plugins/x/src")));
		assert.equal(git(w.remote, "ls-tree", "-r", "main").includes("160000"), false, "no gitlink");
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(read(b, "plugins/x/dist/main.js"), "built");
		// A deleted dist file in a nested repo is removed from the next commit.
		fs.rmSync(path.join(a, "plugins", "x", "dist", "main.js"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		assert.ok(!remoteFiles(w.remote).includes("plugins/x/dist/main.js"));
	});

	it("force-includes dist/ even when the plugin's .gitignore ignores it", async () => {
		const w = world();
		const a = w.dir("A");
		put(a, "plugins/y/.gitignore", "dist/\nnode_modules/\n");
		put(a, "plugins/y/src/main.ts", "src");
		put(a, "plugins/y/dist/main.js", "built");
		put(a, "plugins/y/node_modules/z/index.js", "dep");
		put(a, "plugins/y/dist/node_modules/q.js", "nested dep");
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		const files = remoteFiles(w.remote);
		assert.ok(files.includes("plugins/y/dist/main.js"));
		assert.ok(files.includes("plugins/y/src/main.ts") && files.includes("plugins/y/.gitignore"));
		assert.ok(!files.some(f => f.includes("node_modules")));
	});

	it("preserves CRLF and binary bytes exactly", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		const crlf = Buffer.from('{"a":1}\r\n{"b":2}\r\n');
		const binary = Buffer.from([0, 1, 2, 13, 10, 255, 13]);
		put(a, "prompts/p.md", crlf);
		put(a, "plugins/z/data/blob.bin", binary);
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.ok(fs.readFileSync(path.join(b, "prompts", "p.md")).equals(crlf));
		assert.ok(fs.readFileSync(path.join(b, "plugins", "z", "data", "blob.bin")).equals(binary));
	});

	it("excludes its own data, temp files, caches and secrets", async () => {
		const w = world();
		const a = w.dir("A");
		put(a, `${PLUGIN_DATA}/status.json`, "{}");
		put(a, "plugins/git-sync/dist/main.js", "built");
		put(a, "chats/c.json.tmp-1234", "partial");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z"));
		put(a, "debug/x.jsonl", "x");
		put(a, "model-catalog.json", "{}");
		put(a, "auth.json", "{}");
		put(a, "plugins/w/data/auth.json", "{}");
		put(a, "plugins/w/data/ok.json", "{}");
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		assert.deepEqual(remoteFiles(w.remote).sort(), ["chats/c.json", "plugins/git-sync/dist/main.js", "plugins/w/data/ok.json"]);
	});

	it("retries when the push is rejected because the remote moved", async () => {
		const w = world();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/a.json", chat("a", "2026-01-01T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		put(a, "chats/a2.json", chat("a2", "2026-01-02T00:00:00Z"));
		await engine(a).sync({ remoteUrl: w.remote, branch: "main" });
		// A third device pushes while B is between fetch and push.
		const c = w.dir("C");
		execFileSync(GIT, ["clone", "-q", w.remote, c]);
		let pushed = false;
		put(b, "chats/b.json", chat("b", "2026-01-03T00:00:00Z"));
		const out = await engine(b, {
			busy: () => {
				if (!pushed) {
					pushed = true;
					put(c, "chats/c.json", chat("c", "2026-01-04T00:00:00Z"));
					execFileSync(GIT, ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", "add", "-A"], { cwd: c });
					execFileSync(GIT, ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", "commit", "-q", "--no-verify", "-m", "c"], { cwd: c });
					execFileSync(GIT, ["push", "-q", "origin", "HEAD:main"], { cwd: c });
				}
				return false;
			},
		}).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		assert.ok(pushed);
		for (const f of ["chats/a.json", "chats/a2.json", "chats/b.json", "chats/c.json"]) assert.ok(exists(b, f), f);
		assert.deepEqual(remoteFiles(w.remote).sort(), ["chats/a.json", "chats/a2.json", "chats/b.json", "chats/c.json"]);
	});
});
