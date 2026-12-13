/**
 * The manimgx scene pre-check: a pure,
 * static screen of model-written Python BEFORE any subprocess runs it.
 *
 * This is DEFENSE IN DEPTH, NOT A SANDBOX. Python cannot be confined by
 * reading its source; the check narrows the obvious routes (foreign
 * imports, dynamic code, introspection escapes, file IO) so an honest
 * model's mistakes and the common injection shapes fail loudly, and the
 * subprocess guardrails (temp cwd, scrubbed env, timeouts) do the rest.
 * Every refusal names the exact violation so the model can correct it.
 */

/** Modules a scene may import (the root name before any dot). */
export const SCENE_IMPORT_ALLOWLIST = [
	"manimgx",
	"math",
	"numpy",
	"typing",
	"itertools",
	"functools",
	"dataclasses",
	"random",
	"colorsys",
] as const;

/** Builtins that load code, reach the interpreter, or read input. */
const BANNED_NAMES = [
	"open",
	"exec",
	"eval",
	"compile",
	"globals",
	"locals",
	"vars",
	"getattr",
	"setattr",
	"delattr",
	"breakpoint",
	"input",
] as const;

/** numpy members that touch the filesystem or raw memory. */
const BANNED_ATTRIBUTES = [
	"load",
	"save",
	"savez",
	"savez_compressed",
	"fromfile",
	"tofile",
	"loadtxt",
	"savetxt",
	"genfromtxt",
	"fromregex",
	"memmap",
	"ctypeslib",
	"DataSource",
] as const;

/** Dunders a scene legitimately needs (helper mobject constructors). */
const ALLOWED_DUNDERS = new Set(["__init__"]);

export type SceneCheck =
	| { ok: true; sceneName: string; threeD: boolean }
	| { ok: false; problems: string[] };

/**
 * Blank out comments and plain string-literal contents (keeping line
 * structure and quotes) so text inside labels like Text("open the door")
 * never trips a code rule. f-string contents are KEPT: their {…} fields
 * are code. Exported for tests.
 */
export function codeOnly(source: string): string {
	let out = "";
	let i = 0;
	const n = source.length;
	while (i < n) {
		const ch = source[i]!;
		if (ch === "#") {
			while (i < n && source[i] !== "\n") i++;
			continue;
		}
		if (ch === '"' || ch === "'") {
			// Find the literal's prefix (letters immediately before the quote).
			let p = out.length - 1;
			while (p >= 0 && /[A-Za-z]/.test(out[p]!)) p--;
			const prefix = out.slice(p + 1).toLowerCase();
			const isF = prefix.includes("f");
			const triple = source.startsWith(ch.repeat(3), i);
			const quote = triple ? ch.repeat(3) : ch;
			out += quote;
			i += quote.length;
			while (i < n && !source.startsWith(quote, i)) {
				const c = source[i]!;
				if (c === "\\" && i + 1 < n) {
					out += isF ? source.slice(i, i + 2) : "  ";
					i += 2;
					continue;
				}
				if (!triple && c === "\n") break; // unterminated: let Python report it
				out += isF ? c : c === "\n" ? "\n" : " ";
				i++;
			}
			if (source.startsWith(quote, i)) {
				out += quote;
				i += quote.length;
			}
			continue;
		}
		out += ch;
		i++;
	}
	return out;
}

export function checkScene(source: string): SceneCheck {
	const problems: string[] = [];
	const code = codeOnly(source);
	const allowed = SCENE_IMPORT_ALLOWLIST as readonly string[];

	for (const raw of code.split("\n")) {
		const line = raw.trim();
		const from = /^from\s+([A-Za-z_.][\w.]*)\s+import\b/.exec(line);
		if (from) {
			const root = from[1]!.split(".")[0]!;
			if (!allowed.includes(root)) problems.push(`import of "${from[1]}" is not allowed (allowed: ${allowed.join(", ")})`);
			continue;
		}
		const imp = /^import\s+(.+)$/.exec(line);
		if (imp) {
			for (const part of imp[1]!.split(",")) {
				const name = part.trim().split(/\s+/)[0] ?? "";
				const root = name.split(".")[0]!;
				if (!allowed.includes(root)) problems.push(`import of "${name}" is not allowed (allowed: ${allowed.join(", ")})`);
			}
		}
	}
	// `__import__`, `importlib` and friends via dunders or bare names.
	for (const m of code.matchAll(/\b__\w+__\b/g)) {
		if (!ALLOWED_DUNDERS.has(m[0])) problems.push(`"${m[0]}" is not allowed (no dunder access except __init__)`);
	}
	for (const name of BANNED_NAMES) {
		// A bare name (not an attribute like m.open) anywhere in code.
		if (new RegExp(`(?<![\\w.])${name}\\b`).test(code)) problems.push(`"${name}" is not allowed in scenes`);
	}
	for (const attr of BANNED_ATTRIBUTES) {
		if (new RegExp(`\\.${attr}\\b`).test(code)) problems.push(`".${attr}" (file or raw-memory access) is not allowed in scenes`);
	}
	if (/\.say\s*\(/.test(code)) problems.push("narration (self.say) is not allowed: animations are silent; the teacher narrates");
	if (/\badd_sound\b/.test(code) || /\bSound\s*\(/.test(code)) problems.push("sound (add_sound / Sound) is not allowed: animations are silent");

	const scenes = [...code.matchAll(/^class\s+(\w+)\s*\(([^)]*)\)\s*:/gm)].filter((m) => /\b\w*Scene\b/.test(m[2]!));
	if (scenes.length !== 1) {
		problems.push(`the file must define exactly ONE Scene subclass (found ${scenes.length})`);
	}
	if (problems.length > 0) return { ok: false, problems: [...new Set(problems)] };
	const scene = scenes[0]!;
	return { ok: true, sceneName: scene[1]!, threeD: /ThreeD/.test(scene[2]!) };
}
