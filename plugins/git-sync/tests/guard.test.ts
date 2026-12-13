import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { after, before, describe, it } from "node:test";
import { createGit, findGit, type Git } from "../src/backend/git.ts";
import { createSyncEngine } from "../src/backend/sync.ts";

/** The apply-phase guard: a file the server changes between the local commit and
 * the apply must never be overwritten (non-ledger → deferred; ledger → append). */

const found = findGit();
if (!found) throw new Error("git is required for these tests");
const GIT = found.binary;

let root: string;
before(() => { root = fs.mkdtempSync(path.join(os.tmpdir(), "git-sync-guard-")); });
after(() => { fs.rmSync(root, { recursive: true, force: true }); });

let counter = 0;
function setup() {
	const base = path.join(root, `w${++counter}`);
	const remote = path.join(base, "remote.git");
	fs.mkdirSync(base, { recursive: true });
	execFileSync(GIT, ["init", "--bare", "-q", "-b", "main", remote]);
	const dir = (name: string) => { const d = path.join(base, name); fs.mkdirSync(d, { recursive: true }); return d; };
	return { remote, dir, base };
}

function engine(dataDir: string, onFetch?: () => void) {
	const hooksDir = path.join(path.dirname(dataDir), `${path.basename(dataDir)}-hooks`);
	fs.mkdirSync(hooksDir, { recursive: true });
	const real = createGit({ binary: GIT, cwd: dataDir, hooksDir });
	const git: Git = {
		binary: real.binary,
		cwd: real.cwd,
		async run(args, options) {
			const result = await real.run(args, options);
			if (args[0] === "fetch" && onFetch) onFetch();
			return result;
		},
	};
	return createSyncEngine({ dataDir, git, hostname: path.basename(dataDir), pluginDataRel: "plugins/git-sync/data", isBusy: () => false, ledgerRewriteAllowed: () => true });
}

const put = (dir: string, rel: string, content: string) => {
	const file = path.join(dir, ...rel.split("/"));
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, content);
};
const read = (dir: string, rel: string) => fs.readFileSync(path.join(dir, ...rel.split("/")), "utf8");
const exists = (dir: string, rel: string) => fs.existsSync(path.join(dir, ...rel.split("/")));
const git = (dir: string, ...args: string[]) => execFileSync(GIT, args, { cwd: dir, encoding: "utf8" }).trim();
const chat = (id: string, updatedAt: string, text: string) => JSON.stringify({ id, updatedAt, messages: [text] });

describe("apply-phase guard", () => {
	it("defers when a chat the remote changed is modified locally after the commit", async () => {
		const w = setup();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "chats/c.json", chat("c", "2026-01-01T00:00:00Z", "base"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal(read(b, "chats/c.json"), chat("c", "2026-01-01T00:00:00Z", "base"));

		// Remote-only changes: A edits the chat and adds a new file.
		put(a, "chats/c.json", chat("c", "2026-01-02T00:00:00Z", "remote edit"));
		put(a, "chats/new.json", chat("new", "2026-01-02T00:00:00Z", "remote new"));
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");

		// B: the server rewrites the chat after staging/commit (during fetch).
		const localWrite = chat("c", "2026-01-03T00:00:00Z", "server wrote during sync");
		const headBefore = git(b, "rev-parse", "HEAD");
		const out = await engine(b, () => put(b, "chats/c.json", localWrite)).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "deferred", out.message);
		assert.match(out.message, /chats\/c\.json/);
		assert.equal(read(b, "chats/c.json"), localWrite, "local write untouched");
		assert.equal(exists(b, "chats/new.json"), false, "no remote files written");
		assert.equal(git(b, "rev-parse", "HEAD"), headBefore, "HEAD not moved (nothing was staged before the mutation)");
		assert.equal(out.appliedFiles, 0);

		// Next attempt commits the local write and resolves by newer updatedAt.
		const retry = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(retry.result, "ok", retry.message);
		assert.equal(read(b, "chats/c.json"), localWrite);
		assert.ok(exists(b, "chats/new.json"));
	});

	it("appends remote ledger lines after local lines added during the sync", async () => {
		const w = setup();
		const a = w.dir("A"), b = w.dir("B");
		put(a, "graph/nodes.jsonl", '{"id":"n1"}\n');
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");
		assert.equal((await engine(b).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");

		put(a, "graph/nodes.jsonl", '{"id":"n1"}\n{"id":"remote"}\n');
		assert.equal((await engine(a).sync({ remoteUrl: w.remote, branch: "main" })).result, "ok");

		const out = await engine(b, () => fs.appendFileSync(path.join(b, "graph", "nodes.jsonl"), '{"id":"local-during-sync"}\n'))
			.sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(out.result, "ok", out.message);
		const lines = read(b, "graph/nodes.jsonl").split("\n").filter(Boolean);
		assert.deepEqual(lines, ['{"id":"n1"}', '{"id":"local-during-sync"}', '{"id":"remote"}']);
		// The extra local line is an uncommitted change and is synced next time.
		assert.match(git(b, "status", "--porcelain"), /graph\/nodes\.jsonl/);
		const next = await engine(b).sync({ remoteUrl: w.remote, branch: "main" });
		assert.equal(next.result, "ok", next.message);
		assert.equal(git(b, "status", "--porcelain"), "");
		assert.deepEqual(git(w.remote, "show", "main:graph/nodes.jsonl").split("\n").filter(Boolean).sort(),
			['{"id":"local-during-sync"}', '{"id":"n1"}', '{"id":"remote"}']);
	});
});
