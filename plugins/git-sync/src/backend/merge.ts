/**
 * Pure per-path merge rules for paths changed on BOTH sides since the merge base
 * (approved plan). The engine handles one-sided changes and identical results
 * itself; these functions never touch git or the filesystem.
 *
 *  - ledger  graph/{nodes,chains,sessions,coverage}.jsonl: 3-way line merge.
 *            Keep lines both sides have, plus lines either side added since the
 *            base; lines either side deleted stay deleted. Readers merge lines by
 *            id, so duplicate ids across lines are harmless.
 *  - newer   chats/*.json, jobs/*.json, graph/positions.json: newer top-level
 *            updatedAt wins; edit-vs-delete keeps the edited file; a tie or a
 *            missing/unparseable updatedAt is a conflict.
 *  - strict  everything else: differing contents are a conflict.
 */

export type MergeKind = "ledger" | "newer" | "strict";

/** File contents on one side; null = absent on that side. */
export type Side = Buffer | null;

export type Resolution =
	| { ok: true; content: Buffer | null }
	| { ok: false; reason: string };

const LEDGER = /^graph\/(nodes|chains|sessions|coverage)\.jsonl$/;
const NEWER = /^(chats\/[^/]+\.json|jobs\/[^/]+\.json|graph\/positions\.json)$/;

/** Classify a data-folder-relative path (forward slashes). */
export function classify(path: string): MergeKind {
	if (LEDGER.test(path)) return "ledger";
	if (NEWER.test(path)) return "newer";
	return "strict";
}

export function resolveBothChanged(path: string, base: Side, ours: Side, theirs: Side): Resolution {
	if (sameSide(ours, theirs)) return { ok: true, content: ours };
	switch (classify(path)) {
		case "ledger":
			return { ok: true, content: mergeLedger(base, ours, theirs) };
		case "newer":
			return newerWins(ours, theirs);
		case "strict":
			return { ok: false, reason: ours === null || theirs === null ? "Deleted on one device and changed on the other" : "Changed differently on both devices" };
	}
}

function sameSide(a: Side, b: Side): boolean {
	if (a === null || b === null) return a === b;
	return a.equals(b);
}

function lines(side: Side): string[] {
	if (side === null || side.length === 0) return [];
	const out = side.toString("utf8").split("\n");
	if (out[out.length - 1] === "") out.pop();
	return out;
}

/**
 * 3-way line merge. Output order: this device's kept lines in their existing
 * order, then the remote's kept additions in remote order. When the remote only
 * appended, the result therefore starts with this device's exact bytes, which
 * lets the engine apply it as a pure append.
 */
export function mergeLedger(base: Side, ours: Side, theirs: Side): Buffer {
	const b = new Set(lines(base));
	const o = lines(ours);
	const t = lines(theirs);
	const oSet = new Set(o);
	const tSet = new Set(t);
	const out: string[] = [];
	for (const line of o) if (tSet.has(line) || !b.has(line)) out.push(line);
	const added = new Set<string>();
	for (const line of t) {
		if (oSet.has(line) || b.has(line) || added.has(line)) continue;
		added.add(line);
		out.push(line);
	}
	return Buffer.from(out.length ? `${out.join("\n")}\n` : "", "utf8");
}

function updatedAt(side: Buffer): number | null {
	try {
		const value = JSON.parse(side.toString("utf8")) as unknown;
		if (!value || typeof value !== "object" || Array.isArray(value)) return null;
		const stamp = (value as Record<string, unknown>).updatedAt;
		if (typeof stamp !== "string") return null;
		const time = Date.parse(stamp);
		return Number.isFinite(time) ? time : null;
	} catch {
		return null;
	}
}

export function newerWins(ours: Side, theirs: Side): Resolution {
	if (ours === null) return { ok: true, content: theirs };
	if (theirs === null) return { ok: true, content: ours };
	const o = updatedAt(ours);
	const t = updatedAt(theirs);
	if (o === null || t === null) return { ok: false, reason: "Changed on both devices and updatedAt is missing or unreadable" };
	if (o === t) return { ok: false, reason: "Changed on both devices with the same updatedAt" };
	return { ok: true, content: o > t ? ours : theirs };
}
