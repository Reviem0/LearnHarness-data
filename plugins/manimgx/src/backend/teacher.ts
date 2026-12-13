/**
 * Teacher-facing contributions: the manimgx_animation background tool, its
 * doctrine instructions, and the outcome → steer text/card data formatter.
 * Wording is carried over from the former core `animation` job kind.
 */

import type { ModelCatalogResponse, PluginBackgroundPresentation, PluginBackgroundTool, PluginModelSpec, PluginTaskOutcome, PluginToolContext } from "learnharness-plugin-api";
import type { TSchema } from "typebox";
import { INSTALL_COMMAND, RENDER, TOOL_NAME, WORKER_ID, type AnimationCardData, type ManimgxSettings, type ManimgxStatus } from "../shared.ts";
import type { MediaStore } from "./media.ts";
import { workerPrompt, type WorkerInput } from "./worker.ts";

export const TEACHER_INSTRUCTIONS = `### \`${TOOL_NAME}\` — explanations that unfold over time

Choose an artifact by what the learner does with it: **watch it unfold** → \`${TOOL_NAME}\` (a process, transformation, derivation, construction, or 3D structure shown step by step); **operate it** → \`demo\`; **look at one picture** → \`visual\`; **see relations** → mermaid inline.

A background sub-agent writes one short ManimGX scene, **inspects its storyboard, looks at it**, iterates until correct, and renders a silent MP4 that plays in the lesson. **Prefer it whenever the idea unfolds and watching beats reading**: a limit forming, a vector being decomposed, an algorithm stepping through data, a proof's construction, a solid of revolution sweeping out. Inputs: \`title\` (short, for the card) and \`brief\` — the sequence of what appears and changes, in order; exact values, formulas and labels; what to emphasize; a rough duration (usually 10–40 s). One idea per animation; the maker sees nothing else of the lesson. **The video is silent: you are the narrator** — when it arrives, tell the learner what to watch for and when ("around 8 s the rectangles shrink — watch the total stay put"), then teach from its moments.

The call is fire-and-forget like the other artifact tools: announce what's coming, keep teaching, never wait or poll, never fabricate; failures and aborts arrive as messages. Parallel dispatch is fine when genuinely independent — an animation of a process beside a demo to operate it.`;

export const TOOL_DESCRIPTION =
	"Dispatch a background sub-agent that writes ONE short ManimGX animation (a silent MP4), inspects its storyboard, " +
	"LOOKS at it, iterates until correct, and renders it into the lesson. Use it when the idea UNFOLDS and the learner " +
	"should WATCH it: a process, a transformation, a derivation step by step, a geometric construction, 3D structure. " +
	"For something the learner should OPERATE use demo; for one static picture use visual; for relations use mermaid. " +
	"The call is ASYNC and fire-and-forget — it resolves immediately and your turn continues; the animation arrives later " +
	"as a new message. Write a precise brief: sequence, exact values and labels, rough duration.";

const INPUT_SCHEMA = {
	type: "object",
	properties: {
		title: { type: "string", minLength: 1, maxLength: 200, description: "Short title for the animation card, e.g. 'Riemann sums converging'." },
		brief: {
			type: "string", minLength: 1, maxLength: 20000,
			description: "Precise brief for ONE silent animation: what appears, in what order, what moves or changes and how, exact " +
				"values/formulas/labels, and a rough duration (usually 10–40 s). The maker sees NOTHING else of the lesson.",
		},
	},
	required: ["title", "brief"],
	additionalProperties: false,
} as unknown as TSchema;

/** The worker model: the plugin override, else the host's resolved vision slot. */
export function resolveModel(settings: ManimgxSettings, catalog: ModelCatalogResponse): PluginModelSpec {
	if (settings.model) return { ...settings.model };
	const slot = catalog.slots.vision;
	if (!slot) throw new Error("No model for animations: set the vision model slot in Settings → Agent → Models, or choose a model in the ManimGX plugin settings.");
	return { ...slot.model, ...(slot.thinkingLevel ? { thinkingLevel: slot.thinkingLevel } : {}) };
}

export function successText(title: string, durationSec: number, notes: string | undefined): string {
	return `The animation "${title}" is rendered (${durationSec.toFixed(1)} s, silent), verified by storyboard inspection, and playing in the lesson. Maker notes: ${
		notes ?? "(none)"
	}.\nThe video has no sound: narrate it in prose — tell the learner what to watch for and when, then reference its moments as you teach.`;
}

export function failureText(title: string, reason: string): string {
	return `The animation "${title}" could not be made: ${reason}. Fall back to prose, a visual figure or mermaid; if the brief was the problem, re-call ${TOOL_NAME} with a tighter one.`;
}

export const CANCELLED_TEXT =
	`The animation job was aborted by the learner — no animation is coming. Acknowledge it in one line and teach without it (a re-dispatch is fine if the learner wants it).`;

export interface TeacherDeps {
	status(): ManimgxStatus;
	ensureProbed(): Promise<ManimgxStatus>;
	readSettings(): ManimgxSettings;
	catalog(): Promise<ModelCatalogResponse>;
	media: MediaStore;
	fatalReason(taskId: string): string | undefined;
}

/** Side-effect-free outcome presentation (reads the media record only). */
export function formatOutcome(outcome: PluginTaskOutcome, context: PluginToolContext, deps: Pick<TeacherDeps, "media" | "fatalReason">): PluginBackgroundPresentation {
	const chatId = context.chatId;
	let record = null;
	try { record = deps.media.readRecord(chatId, outcome.id); } catch { /* unreadable → generic title */ }
	const title = record?.title ?? "Animation";
	if (outcome.status === "succeeded") {
		const notes = typeof (outcome.result as { notes?: unknown })?.notes === "string" ? (outcome.result as { notes: string }).notes : undefined;
		if (record?.media) {
			const { sourceHash: _hash, ...media } = record.media;
			const data: AnimationCardData = { chatId, title, media, ...(notes ? { notes } : {}) };
			return { text: successText(title, media.durationSec, notes), data };
		}
		const reason = "the rendered video is missing";
		const data: AnimationCardData = { chatId, title, failed: true, status: "failed", notes: `FAILED: ${reason}` };
		return { text: failureText(title, reason), data };
	}
	if (outcome.status === "cancelled") {
		const data: AnimationCardData = { chatId, title, failed: true, status: "cancelled", notes: "Cancelled." };
		return { text: CANCELLED_TEXT, data };
	}
	const reason = deps.fatalReason(outcome.id)
		?? (outcome.status === "interrupted" ? "the app restarted or the plugin was disabled before it finished" : outcome.error.message);
	const data: AnimationCardData = { chatId, title, failed: true, status: outcome.status, notes: `FAILED: ${reason}` };
	return { text: failureText(title, reason), data };
}

export function animationTool(deps: TeacherDeps): PluginBackgroundTool<TSchema> {
	return {
		name: TOOL_NAME,
		label: "Animation",
		description: TOOL_DESCRIPTION,
		parameters: INPUT_SCHEMA,
		workerId: WORKER_ID,
		async prepare(params: unknown, context) {
			const { title, brief } = params as { title: string; brief: string };
			const status = await deps.ensureProbed();
			if (!status.available) throw new Error(`manimgx is not available on this machine (${status.reason ?? "unknown reason"}; install with \`${INSTALL_COMMAND}\`) — explain in prose, or use visual/mermaid instead.`);
			const settings = deps.readSettings();
			const model = resolveModel(settings, await deps.catalog());
			const input: WorkerInput = {
				chatId: context.chatId,
				title: title.trim(),
				brief,
				render: { width: RENDER[settings.quality].width, height: RENDER[settings.quality].height, fps: RENDER[settings.quality].fps },
				limits: { inspectTimeoutMs: settings.inspectTimeoutSec * 1000, renderTimeoutMs: settings.renderTimeoutSec * 1000, maxDurationSec: settings.maxDurationSec },
				maxTurns: settings.maxIterations,
			};
			return { input, prompt: workerPrompt(input), model, maxTurns: input.maxTurns };
		},
		format: (outcome, context) => formatOutcome(outcome, context, deps),
	};
}
