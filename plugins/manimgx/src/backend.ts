import type { PluginBackendContext } from "learnharness-plugin-api";
import { isSafeId, type ManimgxSettings, type ManimgxStatus } from "./shared.ts";
import { createManimgxApi } from "./backend/manimgx.ts";
import { createMediaStore } from "./backend/media.ts";
import { createSettingsStore } from "./backend/settings-store.ts";
import { animationTool, TEACHER_INSTRUCTIONS } from "./backend/teacher.ts";
import { createAnimationWorker } from "./backend/worker.ts";

const record = (value: unknown): Record<string, unknown> => {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Expected an object");
	return value as Record<string, unknown>;
};
const ids = (value: unknown) => {
	const v = record(value);
	if (!isSafeId(v.chatId) || !isSafeId(v.mediaId)) throw new Error("Invalid chatId or mediaId");
	return { chatId: v.chatId, mediaId: v.mediaId };
};

export async function activate(ctx: PluginBackendContext) {
	const manimgx = createManimgxApi();
	const media = createMediaStore(ctx.dataDirectory);
	const settings = createSettingsStore(ctx.dataDirectory);

	// Deleted sessions' videos: no deletion event exists, so sweep on activation.
	try {
		const removed = media.sweepOrphans(chatId => ctx.learning.getSession(chatId) !== null);
		if (removed.length) console.info(`[manimgx] removed media of ${removed.length} deleted session(s)`);
	} catch (error) { console.warn("[manimgx] orphan sweep failed:", error); }

	// Probe in the background; the tool is withheld until manimgx is found.
	void manimgx.ensureProbed().catch(() => undefined);

	const worker = createAnimationWorker({ manimgx, media, waitForTask: taskId => ctx.workers.wait(taskId, ctx.signal) });
	ctx.workers.register(worker.definition);

	const tool = animationTool({
		status: () => manimgx.status(),
		ensureProbed: () => manimgx.ensureProbed(),
		readSettings: () => settings.read(),
		catalog: () => ctx.inference.catalog(),
		media,
		fatalReason: worker.fatalReason,
	});
	ctx.registerInstructions({ agents: ["teacher"], text: TEACHER_INSTRUCTIONS });
	ctx.registerTools({
		agents: ["teacher"],
		create: context => {
			// Withheld when manimgx is missing; a stale "unavailable" re-probes for later turns.
			if (!manimgx.status().available) { void manimgx.ensureProbed().catch(() => undefined); return []; }
			return [ctx.createBackgroundTool(context, tool)];
		},
	});

	const settingsView = async (force = false): Promise<{ settings: ManimgxSettings | null; error?: string; status: ManimgxStatus; vision: { provider: string; id: string } | null }> => {
		const status = await manimgx.ensureProbed(force);
		let vision = null;
		try { const slot = (await ctx.inference.catalog()).slots.vision; vision = slot ? { provider: slot.model.provider, id: slot.model.id } : null; } catch { /* catalog unavailable */ }
		try { return { settings: settings.read(), status, vision }; }
		catch (error) { return { settings: null, error: error instanceof Error ? error.message : String(error), status, vision }; }
	};
	ctx.handle("getSettings", () => settingsView());
	ctx.handle("recheck", () => settingsView(true));
	ctx.handle("setSettings", input => settings.write(record(input)));
	ctx.handle("mediaInfo", input => {
		const { chatId, mediaId } = ids(input);
		const info = media.chunkCount(chatId, mediaId);
		if (!info) throw new Error("This video is no longer available");
		return info;
	});
	ctx.handle("mediaChunk", input => {
		const { chatId, mediaId } = ids(input);
		const index = record(input).index;
		if (typeof index !== "number") throw new Error("index must be a number");
		return media.readChunk(chatId, mediaId, index);
	});
	ctx.handle("sceneSource", input => {
		const { chatId, mediaId } = ids(input);
		const scene = media.readScene(chatId, mediaId);
		if (scene === null) throw new Error("This scene is no longer available");
		return scene;
	});
}
