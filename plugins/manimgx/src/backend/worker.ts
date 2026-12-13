/**
 * The animation worker: authors ONE manimgx scene from a brief, checks it
 * with `manimgx inspect` (timeline, layout problems, storyboard sheets),
 * LOOKS at the storyboard, iterates, renders the final MP4 itself through
 * render_scene, then submits short notes for the teacher.
 *
 * Doctrine gates (enforced in code, not only in the prompt):
 *  - render_scene refuses unless the CURRENT source was inspected cleanly
 *    (exit 0, a storyboard returned to the model, within the length limit);
 *  - submit_result is refused (validateResult) unless the CURRENT source
 *    has a successful render. Nothing unrendered or unlooked is delivered.
 */

import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { AgentTool, AgentToolResult } from "@earendil-works/pi-agent-core";
import type { ImageContent, TextContent } from "@earendil-works/pi-ai";
import type { PluginTaskOutcome, PluginWorkerContext, PluginWorkerDefinition } from "learnharness-plugin-api";
import type { TSchema } from "typebox";
import { isSafeId, WORKER_ID } from "../shared.ts";
import { inspectDurationSec, mp4DurationSec, reportsLayoutProblems, type InspectRun, type ManimgxApi } from "./manimgx.ts";
import type { MediaStore } from "./media.ts";
import { checkScene } from "./scene-check.ts";

export const SCENE_FILE = "scene.py";
/** Storyboard sheets above this size are not sent to the model. */
const MAX_SHEET_BYTES = 5 * 1024 * 1024;

/** Accepted task input, fixed at dispatch (settings changes affect new tasks only). */
export interface WorkerInput {
	chatId: string;
	title: string;
	brief: string;
	render: { width: number; height: number; fps: number };
	limits: { inspectTimeoutMs: number; renderTimeoutMs: number; maxDurationSec: number };
	/** The host's maxTurns for this task, so tool results can report the remaining budget. */
	maxTurns: number;
}

export function parseWorkerInput(value: unknown): WorkerInput {
	const v = value as WorkerInput;
	const positive = (n: unknown) => typeof n === "number" && Number.isFinite(n) && n > 0;
	if (!v || typeof v !== "object" || !isSafeId(v.chatId) || typeof v.title !== "string" || typeof v.brief !== "string"
		|| !Number.isSafeInteger(v.maxTurns) || v.maxTurns < 1
		|| !v.render || !positive(v.render.width) || !positive(v.render.height) || !positive(v.render.fps)
		|| !v.limits || !positive(v.limits.inspectTimeoutMs) || !positive(v.limits.renderTimeoutMs) || !positive(v.limits.maxDurationSec))
		throw new Error("Invalid animation task input");
	return v;
}

export const INSTRUCTIONS = `You are an animation maker — the author of ONE short, precise explanatory animation, written as a
ManimGX scene (Python, Manim Community Edition-compatible API, fully typed). You receive a brief describing
an idea the learner should WATCH unfold, and you deliver a scene that animates exactly that. You never see
the lesson; the brief is everything you know.

Above everything: CORRECTNESS. The animation must not assert anything false. A wrong value, a vector the
wrong way, a step out of order or a mislabeled object is a failure even if it renders cleanly.

ManimGX essentials:
- \`import manimgx as m\`. Exactly ONE scene class: \`class Name(m.Scene)\` (or \`m.ThreeDScene\` for 3D),
  with \`def construct(self) -> None:\`. Names like m.Circle, m.MathTex, m.Text, m.Axes, m.Create, m.Write,
  m.Transform, m.FadeIn, m.BLUE come from the package. Use keyword arguments and \`.animate\` chains.
- Time advances only in \`self.play(...)\` (1 s default, or run_time=) and \`self.wait(seconds)\`;
  \`self.add(...)\` shows an object without animating it.
- The frame is 14.2 × 8 units centered on the origin: keep content inside x ∈ [-7, 7], y ∈ [-4, 4],
  with margin. Math is MathTex (LaTeX input is accepted).
- SILENT: never use self.say, add_sound or Sound — the teacher narrates around the video.
- Imports: only manimgx, math, numpy, typing, itertools, functools, dataclasses, random, colorsys. No file
  access, no dynamic code (open/exec/eval/getattr…), no dunder access except __init__. A static check
  refuses violations before the scene runs.
- Keep the whole animation under the length limit stated in the task — usually 10–40 s. Pace for a learner:
  give each step time to be read (short waits after key moments), one idea per scene, fewest objects.

Your tools:
- write_scene({ source }) — write the complete scene file (overwrites).
- edit_scene({ old_text, new_text }) — exact-match replacement; old_text must appear EXACTLY ONCE.
- inspect_scene({ times? }) — run \`manimgx inspect\`: you get the timeline, any 2D layout problems
  (overlaps, out-of-frame), and the storyboard sheets as images. Pass times (seconds, or "end") to look at
  specific moments.
- render_scene() — render the final MP4 of the CURRENT scene. Allowed only after that exact scene inspected
  cleanly. Render problems come back to you; fix, re-inspect and render again.
- submit_result({ result: { notes } }) — finish. Accepted only after the CURRENT scene rendered successfully.

THE ONE RULE THAT MATTERS MOST: verify by looking. You are done only when the CURRENT scene inspects cleanly
and you have LOOKED at its storyboard and confirmed it is true to the brief: every value, direction, label
and step order correct; nothing overlapping, clipped or too small; the sequence readable. Inspect specific
times when a moment matters. Fix and re-inspect until right, then render_scene.

Finish with submit_result, whose notes are 1–2 sentences for the teacher — what the animation shows and
roughly when the key moments happen (e.g. "the area fills at ~8 s"). NEVER include the code. If you genuinely
cannot animate the brief correctly, do not submit; say exactly that and why in a final message.`;

export function workerPrompt(input: Pick<WorkerInput, "title" | "brief" | "limits" | "maxTurns">): string {
	return [
		`Brief for ONE animation titled "${input.title}" (from the teacher, verbatim — it is everything you know):`,
		input.brief.trim() || "(no brief)",
		"",
		`Length limit: ${input.limits.maxDurationSec} seconds.`,
		`Turn budget: ${input.maxTurns} turns in total; render_scene and submit_result take one turn each. Every tool result reports the turns left.`,
		"Write the scene, inspect it, look at the storyboard, iterate until correct, render it, then submit your notes.",
	].join("\n");
}

const RESULT_SCHEMA = {
	type: "object",
	properties: { notes: { type: "string", minLength: 1, maxLength: 1000 } },
	required: ["notes"],
	additionalProperties: false,
} as unknown as TSchema;

const schema = (properties: Record<string, unknown>, required: string[] = []) =>
	({ type: "object", properties, required, additionalProperties: false }) as unknown as TSchema;

export const hashScene = (source: string) => createHash("sha256").update(source).digest("hex");

/** Per-task, in-memory state: tools mutate it; validateResult/format only read it. */
interface TaskState {
	input: WorkerInput;
	dir: string;
	scene: string | null;
	/** Hash of the source whose clean inspection (with storyboard) the model saw. */
	inspectedClean: string | null;
	/** Hash of the source whose render succeeded. */
	rendered: string | null;
	/** An environment failure no scene edit can fix. */
	fatal: string | null;
	/** Tool calls so far. Approximates turns used: parallel calls overcount
	 *  (the notice errs early), refused submits are not seen. */
	calls: number;
}

/** The remaining-budget line appended to every tool result. */
export function budgetNotice(state: Pick<TaskState, "scene" | "inspectedClean" | "rendered" | "calls"> & { maxTurns: number }): string {
	const left = Math.max(0, state.maxTurns - state.calls);
	const hash = state.scene === null ? null : hashScene(state.scene);
	const rendered = hash !== null && state.rendered === hash;
	const needs = rendered ? "finishing needs 1 (submit_result)" : "finishing needs 2 (render_scene, submit_result)";
	const line = `About ${left} turn${left === 1 ? "" : "s"} left; ${needs}.`;
	if (left > 2) return line;
	if (rendered) return `${line} Call submit_result now.`;
	if (hash !== null && state.inspectedClean === hash) return `${line} The current scene is clean: call render_scene now. Any further edit will run out the budget and the animation will be lost.`;
	return line;
}

export interface WorkerDeps {
	manimgx: ManimgxApi;
	media: MediaStore;
	/** Resolves when the task settles (ctx.workers.wait). */
	waitForTask(taskId: string): Promise<PluginTaskOutcome>;
	tmpRoot?: string;
	log?: (message: string) => void;
}

function text(value: string, isError = false): AgentToolResult<undefined> {
	return { content: [{ type: "text", text: value }], details: undefined, ...(isError ? { isError: true } : {}) };
}

function inspectReport(run: InspectRun): string {
	const tail = (t: string) => (t.length > 6000 ? `…${t.slice(-6000)}` : t);
	const parts = [run.timedOut ? "INSPECT TIMED OUT (the scene took too long to run)." : `manimgx inspect exit code: ${run.exitCode}.`];
	if (run.stdout.trim()) parts.push(`Output:\n${tail(run.stdout.trim())}`);
	if (run.exitCode !== 0 && run.stderr.trim()) parts.push(`Errors:\n${tail(run.stderr.trim())}`);
	// Exit 1 is EITHER layout problems or a Python error (which can still leave a
	// partial storyboard): only stdout's "layout: N problems" tells them apart.
	if (run.exitCode === 1 && reportsLayoutProblems(run.stdout)) parts.push("Layout problems were found (marked on the storyboard). Fix them and inspect again.");
	else if (run.exitCode !== 0) parts.push("The scene did not run cleanly. Fix it and inspect again.");
	return parts.join("\n\n");
}

function environmentFailure(run: { stdout: string; stderr: string }): string | null {
	if (/no GPU adapter/i.test(`${run.stderr}\n${run.stdout}`)) return "manimgx found no GPU adapter on this machine (it may be running in a sandbox that hides the GPU)";
	return null;
}

export function snippetAround(source: string, target: string): string {
	const words = target.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "(empty old_text)";
	const lines = source.split("\n");
	let bestAt = -1;
	let bestScore = -1;
	for (let i = 0; i < lines.length; i++) {
		const score = words.filter(w => lines[i]!.includes(w)).length;
		if (score > bestScore) { bestScore = score; bestAt = i; }
	}
	if (bestAt < 0) return "(no similar line found)";
	const from = Math.max(0, bestAt - 1);
	const to = Math.min(lines.length, bestAt + 2);
	return lines.slice(from, to).map((line, idx) => `${from + idx + 1} | ${line}`).join("\n");
}

const TIME = /^(?:\d+(?:\.\d+)?|end)$/;
const isAbort = (error: unknown) => error instanceof Error && error.name === "AbortError";
const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

export function createAnimationWorker(deps: WorkerDeps) {
	const tasks = new Map<string, TaskState>();
	/** Survives task cleanup so format() can name the real failure. */
	const fatalReasons = new Map<string, string>();

	function tools(context: PluginWorkerContext): AgentTool<any>[] {
		const input = parseWorkerInput(context.input);
		const dir = path.join(deps.tmpRoot ?? os.tmpdir(), `lh-manimgx-${context.taskId}`);
		// Idempotent per task: a repeated factory call keeps the task's progress.
		let state = tasks.get(context.taskId);
		if (!state) {
			fs.mkdirSync(dir, { recursive: true });
			state = { input, dir, scene: null, inspectedClean: null, rendered: null, fatal: null, calls: 0 };
			tasks.set(context.taskId, state);
			if (!deps.media.readRecord(input.chatId, context.taskId)) deps.media.writeRecord(input.chatId, context.taskId, { version: 1, title: input.title });
			// Settle: drop the temp dir; an unsuccessful task keeps no MP4.
			deps.waitForTask(context.taskId).then(outcome => {
				if (outcome.status !== "succeeded") deps.media.removeRender(input.chatId, context.taskId);
			}, () => undefined).finally(() => {
				tasks.delete(context.taskId);
				fs.rmSync(dir, { recursive: true, force: true });
			});
		}
		const task = state;

		const signalFor = (signal?: AbortSignal) => (signal ? AbortSignal.any([signal, context.signal]) : context.signal);
		const setFatal = (reason: string) => { task.fatal = reason; fatalReasons.set(context.taskId, reason); return text(`FATAL: ${reason}. This cannot be fixed by editing the scene; do not submit.`, true); };
		const { limits, render } = input;

		const writeScene: AgentTool<any> = {
			name: "write_scene", label: "Write scene",
			description: "Write the complete ManimGX scene file (overwrites any previous version).",
			parameters: schema({ source: { type: "string", description: "The complete Python source of the scene file." } }, ["source"]),
			async execute(_id, params: { source: string }) {
				if (typeof params.source !== "string" || !params.source.includes("class ")) return text("ERROR: expected the complete scene file (with its Scene class) in `source`.", true);
				task.scene = params.source;
				return text(`Saved (${params.source.length} bytes). Call inspect_scene to check it.`);
			},
		};

		const editScene: AgentTool<any> = {
			name: "edit_scene", label: "Edit scene",
			description: "Replace one exact spot in the current scene: old_text must appear EXACTLY ONCE and is replaced by new_text. Call write_scene first. For larger changes, write_scene the whole file.",
			parameters: schema({
				old_text: { type: "string", description: "The exact text to replace — must match exactly once in the current scene." },
				new_text: { type: "string", description: "The replacement text." },
			}, ["old_text", "new_text"]),
			async execute(_id, params: { old_text: string; new_text: string }) {
				if (!task.scene) return text("ERROR: nothing to edit — call write_scene first.", true);
				if (typeof params.old_text !== "string" || typeof params.new_text !== "string" || !params.old_text) return text("ERROR: expected old_text (non-empty) and new_text strings.", true);
				const occurrences = task.scene.split(params.old_text).length - 1;
				if (occurrences === 0) return text(`ERROR: old_text not found. Closest line for reference:\n${snippetAround(task.scene, params.old_text)}`, true);
				if (occurrences > 1) return text(`ERROR: old_text appears ${occurrences} times — it must match EXACTLY ONCE. Include more surrounding context.`, true);
				task.scene = task.scene.replace(params.old_text, () => params.new_text);
				return text("OK — replaced 1 occurrence. Call inspect_scene to check the edited scene.");
			},
		};

		const inspectScene: AgentTool<any> = {
			name: "inspect_scene", label: "Inspect scene",
			description: "Run `manimgx inspect` on the current scene: returns the timeline and layout problems, and shows you the storyboard sheets. Optionally pass times to inspect specific moments.",
			parameters: schema({
				times: { type: "array", items: { type: "string", description: 'A time in seconds (e.g. "2.5") or "end".' }, description: "Specific moments to show on the storyboard." },
			}),
			async execute(_id, params: { times?: string[] }, signal) {
				if (task.fatal) return text(`ERROR: ${task.fatal}`, true);
				if (!task.scene) return text("ERROR: nothing to inspect — call write_scene first.", true);
				const times = params.times;
				if (times !== undefined && (!Array.isArray(times) || !times.every(t => typeof t === "string" && TIME.test(t.trim())))) return text('ERROR: times must be an array of strings like "2.5" or "end".', true);
				const scene = task.scene;
				const check = checkScene(scene);
				if (!check.ok) return text(`SCENE CHECK FAILED — the scene was not run:\n- ${check.problems.join("\n- ")}`, true);
				fs.writeFileSync(path.join(dir, SCENE_FILE), scene, "utf8");
				let run: InspectRun;
				try {
					run = await deps.manimgx.inspect({ dir, file: SCENE_FILE, times: times?.map(t => t.trim()), timeoutMs: limits.inspectTimeoutMs, signal: signalFor(signal) });
				} catch (error) {
					if (isAbort(error)) throw error;
					return setFatal(`manimgx could not run: ${message(error)}`);
				}
				const fatal = environmentFailure(run);
				if (fatal) return setFatal(fatal);
				const images: ImageContent[] = [];
				const notes: string[] = [];
				run.sheets.forEach((sheet, i) => {
					if (sheet.length > MAX_SHEET_BYTES) notes.push(`Storyboard sheet ${i + 1} is too large to show (${(sheet.length / 1048576).toFixed(1)} MB); inspect fewer or specific times.`);
					else images.push({ type: "image", data: sheet.toString("base64"), mimeType: "image/png" });
				});
				const duration = inspectDurationSec(run.stdout);
				const tooLong = duration !== null && duration > limits.maxDurationSec;
				if (tooLong) notes.push(`The scene runs ${duration.toFixed(1)} s — longer than the ${limits.maxDurationSec} s limit. Shorten it (fewer steps, shorter run_time/waits).`);
				const clean = run.exitCode === 0 && !run.timedOut && images.length > 0 && !tooLong;
				if (clean) task.inspectedClean = hashScene(scene);
				notes.push(images.length > 0 ? `${images.length} storyboard sheet(s) follow — inspect them critically (correctness, order, layout, readability).` : "No storyboard was produced.");
				if (clean) notes.push("This scene is clean. If the storyboard is right, call render_scene; otherwise fix and inspect again.");
				const content: (TextContent | ImageContent)[] = [{ type: "text", text: [inspectReport(run), ...notes].join("\n\n") }, ...images];
				return { content, details: undefined, ...(clean ? {} : { isError: true }) };
			},
		};

		const renderScene: AgentTool<any> = {
			name: "render_scene", label: "Render scene",
			description: "Render the final MP4 of the CURRENT scene at the configured quality. Allowed only after that exact scene inspected cleanly and you looked at its storyboard.",
			parameters: schema({}),
			async execute(_id, _params, signal) {
				if (task.fatal) return text(`ERROR: ${task.fatal}`, true);
				if (!task.scene) return text("ERROR: nothing to render — call write_scene first.", true);
				const scene = task.scene;
				const hash = hashScene(scene);
				if (task.inspectedClean !== hash) return text("ERROR: the CURRENT scene has not inspected cleanly. Call inspect_scene, look at the storyboard, fix any problems, then render.", true);
				const check = checkScene(scene);
				if (!check.ok) return text(`ERROR: scene check failed: ${check.problems.join("; ")}`, true);
				fs.writeFileSync(path.join(dir, SCENE_FILE), scene, "utf8");
				let run;
				try {
					run = await deps.manimgx.render({ dir, file: SCENE_FILE, scene: check.sceneName, ...render, timeoutMs: limits.renderTimeoutMs, signal: signalFor(signal) });
				} catch (error) {
					if (isAbort(error)) throw error;
					return setFatal(`manimgx could not run: ${message(error)}`);
				}
				const fatal = environmentFailure(run);
				if (fatal) return setFatal(fatal);
				const problem = (reason: string) => text(`RENDER PROBLEM: ${reason}\nFix the scene, inspect it again, then render again.`, true);
				if (run.timedOut) return problem(`the render timed out after ${Math.round(limits.renderTimeoutMs / 1000)} s`);
				if (run.exitCode !== 0 || !run.file) return problem(`the render failed (exit ${run.exitCode}): ${(run.stderr || run.stdout).trim().slice(-2000)}`);
				const durationSec = mp4DurationSec(fs.readFileSync(run.file));
				if (durationSec === null) return problem("the rendered MP4 could not be read (no movie header)");
				if (durationSec > limits.maxDurationSec) return problem(`the animation runs ${durationSec.toFixed(1)} s — longer than the ${limits.maxDurationSec} s limit. Shorten it (fewer steps, shorter run_time/waits).`);
				context.signal.throwIfAborted();
				const bytes = deps.media.saveRender(input.chatId, context.taskId, run.file, scene);
				deps.media.writeRecord(input.chatId, context.taskId, {
					version: 1, title: input.title,
					media: { id: context.taskId, width: render.width, height: render.height, fps: render.fps, durationSec, bytes, sourceHash: hash },
				});
				task.rendered = hash;
				return text(`Rendered ${render.width}×${render.height} @ ${render.fps} fps, ${durationSec.toFixed(1)} s. Now call submit_result with your 1–2 sentence notes for the teacher.`);
			},
		};

		// Every result ends with the remaining budget (counted before the tool runs).
		return [writeScene, editScene, inspectScene, renderScene].map(tool => ({
			...tool,
			async execute(id, params, signal, onUpdate) {
				task.calls++;
				const result = await tool.execute(id, params, signal, onUpdate);
				const notice = budgetNotice({ ...task, maxTurns: input.maxTurns });
				const first = result.content[0];
				const content = first?.type === "text"
					? [{ ...first, text: `${first.text}\n\n${notice}` }, ...result.content.slice(1)]
					: [{ type: "text" as const, text: notice }, ...result.content];
				return { ...result, content };
			},
		}));
	}

	const definition: PluginWorkerDefinition = {
		id: WORKER_ID,
		instructions: INSTRUCTIONS,
		resultSchema: RESULT_SCHEMA,
		tools,
		validateResult(_result, context) {
			const state = tasks.get(context.taskId);
			if (!state) throw new Error("This task's scene state is unavailable; it cannot be submitted.");
			if (state.fatal) throw new Error(`${state.fatal}. Do not submit; explain the failure in a final message.`);
			if (!state.scene) throw new Error("No scene was written. Write, inspect and render the scene before submitting.");
			if (state.rendered !== hashScene(state.scene)) throw new Error("The CURRENT scene has not been rendered. Inspect it cleanly, call render_scene, then submit.");
		},
	};

	return { definition, fatalReason: (taskId: string) => fatalReasons.get(taskId) };
}
