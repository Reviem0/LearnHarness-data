import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, mergeLedger, newerWins, resolveBothChanged, type Resolution } from "../src/backend/merge.ts";

const b = (text: string) => Buffer.from(text, "utf8");
const text = (buf: Buffer | null) => (buf === null ? null : buf.toString("utf8"));
const chat = (updatedAt: unknown, extra = "") => b(JSON.stringify({ id: "c", updatedAt, extra }));

function okContent(r: Resolution): string | null {
	assert.equal(r.ok, true, r.ok ? "" : r.reason);
	return text((r as { ok: true; content: Buffer | null }).content);
}

// ─── classify ────────────────────────────────────────────────────────────────

test("classify: ledgers", () => {
	for (const p of ["graph/nodes.jsonl", "graph/chains.jsonl", "graph/sessions.jsonl", "graph/coverage.jsonl"]) assert.equal(classify(p), "ledger", p);
});

test("classify: newer-wins records", () => {
	for (const p of ["chats/chat_abc.json", "chats/x.json", "jobs/job_abc.json", "jobs/x.json", "graph/positions.json"]) assert.equal(classify(p), "newer", p);
});

test("classify: everything else is strict, including lookalikes", () => {
	for (const p of [
		"settings.json", "plugins-state.json", "prompts/system-prompt.md", "prompts/teacher/x.md",
		"plugins/manimgx/data/settings.json", "plugins/manimgx/dist/backend.cjs", "core-plugin-data/flashcards/deck.json",
		"graph/sources.json", "graph/source-organization.json", "graph/format.json", "graph/render-settings.json",
		"graph/sub/nodes.jsonl", "x/graph/nodes.jsonl", "graph/nodes.jsonl.tmp-1", "graph/other.jsonl",
		"chats/sub/x.json", "chats/x.jsonl", "jobs/sub/x.json", "x/chats/a.json", "graph/positions.json.bak",
		"themes/t.json",
	]) assert.equal(classify(p), "strict", p);
});

// ─── mergeLedger ─────────────────────────────────────────────────────────────

test("mergeLedger: both appended → ours lines then theirs additions", () => {
	const out = mergeLedger(b("a\nb\n"), b("a\nb\no1\no2\n"), b("a\nb\nt1\n"));
	assert.equal(text(out), "a\nb\no1\no2\nt1\n");
});

test("mergeLedger: theirs deleted a base line → removed", () => {
	assert.equal(text(mergeLedger(b("a\nb\nc\n"), b("a\nb\nc\no\n"), b("a\nc\n"))), "a\nc\no\n");
});

test("mergeLedger: ours deleted a base line → stays deleted", () => {
	assert.equal(text(mergeLedger(b("a\nb\nc\n"), b("a\nc\n"), b("a\nb\nc\nt\n"))), "a\nc\nt\n");
});

test("mergeLedger: a line both sides added appears once", () => {
	assert.equal(text(mergeLedger(b("a\n"), b("a\nx\n"), b("a\nx\ny\n"))), "a\nx\ny\n");
});

test("mergeLedger: empty or absent base is a union", () => {
	const expected = "o1\nshared\nt1\n";
	assert.equal(text(mergeLedger(null, b("o1\nshared\n"), b("shared\nt1\n"))), expected);
	assert.equal(text(mergeLedger(b(""), b("o1\nshared\n"), b("shared\nt1\n"))), expected);
});

test("mergeLedger: theirs-only append → result starts with ours exact bytes", () => {
	const ours = b('{"id":"n1"}\n{"id":"n2"}\n{"id":"o"}\n');
	const out = mergeLedger(b('{"id":"n1"}\n{"id":"n2"}\n'), ours, b('{"id":"n1"}\n{"id":"n2"}\n{"id":"t"}\n'));
	assert.ok(out.subarray(0, ours.length).equals(ours));
	assert.equal(text(out), '{"id":"n1"}\n{"id":"n2"}\n{"id":"o"}\n{"id":"t"}\n');
});

test("mergeLedger: ours without trailing newline still merges and starts with ours", () => {
	const ours = b("a\npartial");
	const out = mergeLedger(b("a\n"), ours, b("a\nt\n"));
	assert.equal(text(out), "a\npartial\nt\n");
	assert.ok(out.subarray(0, ours.length).equals(ours));
});

test("mergeLedger: everything deleted → empty buffer", () => {
	const out = mergeLedger(b("a\nb\n"), b(""), b("a\n"));
	assert.equal(out.length, 0);
	assert.equal(mergeLedger(null, null, null).length, 0);
});

test("mergeLedger: duplicate theirs additions are deduplicated", () => {
	assert.equal(text(mergeLedger(b(""), b("o\n"), b("t\nt\n"))), "o\nt\n");
});

// ─── newerWins ───────────────────────────────────────────────────────────────

test("newerWins: the newer side wins either way", () => {
	const older = chat("2026-11-01T00:00:00.000Z", "old");
	const newer = chat("2026-11-02T00:00:00.000Z", "new");
	assert.equal(okContent(newerWins(newer, older)), text(newer));
	assert.equal(okContent(newerWins(older, newer)), text(newer));
});

test("newerWins: tie → conflict", () => {
	const r = newerWins(chat("2026-11-01T00:00:00.000Z", "a"), chat("2026-11-01T00:00:00.000Z", "b"));
	assert.equal(r.ok, false);
});

test("newerWins: missing, unparseable or non-string updatedAt, or invalid JSON → conflict", () => {
	const good = chat("2026-11-01T00:00:00.000Z");
	for (const bad of [b(JSON.stringify({ id: "c" })), chat("not a date"), chat(12345), chat(null), b("{not json"), b("[1,2]"), b("null")]) {
		assert.equal(newerWins(good, bad).ok, false, text(bad) ?? "");
		assert.equal(newerWins(bad, good).ok, false, text(bad) ?? "");
	}
});

test("newerWins: edit-vs-delete keeps the edited file", () => {
	const edited = chat("2026-11-01T00:00:00.000Z");
	assert.equal(okContent(newerWins(null, edited)), text(edited));
	assert.equal(okContent(newerWins(edited, null)), text(edited));
});

// ─── resolveBothChanged ──────────────────────────────────────────────────────

test("resolveBothChanged: identical sides → ok with that content", () => {
	assert.equal(okContent(resolveBothChanged("settings.json", b("x"), b("same"), b("same"))), "same");
	assert.equal(okContent(resolveBothChanged("settings.json", b("x"), null, null)), null);
});

test("resolveBothChanged: strict differing → conflict", () => {
	const r = resolveBothChanged("settings.json", b("{}"), b('{"a":1}'), b('{"b":2}'));
	assert.equal(r.ok, false);
	assert.equal((r as { reason: string }).reason, "Changed differently on both devices");
});

test("resolveBothChanged: strict delete-vs-edit → conflict with its reason", () => {
	for (const [ours, theirs] of [[null, b("edited")], [b("edited"), null]] as const) {
		const r = resolveBothChanged("plugins-state.json", b("base"), ours, theirs);
		assert.equal(r.ok, false);
		assert.equal((r as { reason: string }).reason, "Deleted on one device and changed on the other");
	}
});

test("resolveBothChanged: ledger with a null side is treated as empty", () => {
	// theirs deleted the whole ledger: base lines vanish, ours additions survive.
	assert.equal(okContent(resolveBothChanged("graph/nodes.jsonl", b("a\nb\n"), b("a\nb\no\n"), null)), "o\n");
	// ours deleted it: base lines vanish, theirs additions survive.
	assert.equal(okContent(resolveBothChanged("graph/chains.jsonl", b("a\n"), null, b("a\nt\n"))), "t\n");
});

test("resolveBothChanged: newer rule applies to chats/jobs/positions", () => {
	const older = chat("2026-11-01T00:00:00.000Z", "old");
	const newer = chat("2026-11-02T00:00:00.000Z", "new");
	for (const p of ["chats/c.json", "jobs/j.json", "graph/positions.json"]) {
		assert.equal(okContent(resolveBothChanged(p, null, older, newer)), text(newer), p);
	}
});
