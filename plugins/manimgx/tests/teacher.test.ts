/** Model resolution, dispatch preparation and the outcome → steer formatter. */
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { ModelCatalogResponse } from "learnharness-plugin-api";
import { createMediaStore, type MediaStore } from "../src/backend/media.ts";
import { animationTool, CANCELLED_TEXT, formatOutcome, resolveModel, type TeacherDeps } from "../src/backend/teacher.ts";
import { DEFAULT_SETTINGS, TOOL_NAME, WORKER_ID } from "../src/shared.ts";

const vision = { model: { provider: "anthropic", id: "vision-model" }, thinkingLevel: "low" };
const catalog = (slot: unknown = vision) => ({ slots: { strong: null, cheap: null, vision: slot } }) as unknown as ModelCatalogResponse;
const context = { chatId: "chat_1", agent: "teacher" as const };

let dir: string;
let media: MediaStore;
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), "manimgx-teacher-")); media = createMediaStore(dir); });
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }); });

const deps = (overrides: Partial<TeacherDeps> = {}): TeacherDeps => ({
	status: () => ({ available: true }),
	ensureProbed: async () => ({ available: true }),
	readSettings: () => DEFAULT_SETTINGS,
	catalog: async () => catalog(),
	media,
	fatalReason: () => undefined,
	...overrides,
});

describe("resolveModel", () => {
	it("uses the vision slot (with its thinking level) when no override is set", () => {
		assert.deepEqual(resolveModel(DEFAULT_SETTINGS, catalog()), { provider: "anthropic", id: "vision-model", thinkingLevel: "low" });
	});
	it("prefers the plugin override", () => {
		assert.deepEqual(resolveModel({ ...DEFAULT_SETTINGS, model: { provider: "p", id: "m" } }, catalog()), { provider: "p", id: "m" });
	});
	it("refuses clearly when neither is set", () => {
		assert.throws(() => resolveModel(DEFAULT_SETTINGS, catalog(null)), /No model for animations/);
	});
});

describe("animation tool", () => {
	it("is the namespaced background tool for the plugin worker", () => {
		const tool = animationTool(deps());
		assert.equal(tool.name, TOOL_NAME);
		assert.equal(tool.workerId, WORKER_ID);
	});

	it("prepare freezes settings into the task input", async () => {
		const settings = { ...DEFAULT_SETTINGS, quality: "1080p60" as const, maxIterations: 7, inspectTimeoutSec: 60, renderTimeoutSec: 200, maxDurationSec: 30 };
		const prepared = await animationTool(deps({ readSettings: () => settings })).prepare({ title: " Limits ", brief: "Show it." }, context);
		assert.deepEqual(prepared.input, {
			chatId: "chat_1", title: "Limits", brief: "Show it.",
			render: { width: 1920, height: 1080, fps: 60 },
			limits: { inspectTimeoutMs: 60000, renderTimeoutMs: 200000, maxDurationSec: 30 },
			maxTurns: 7,
		});
		assert.equal(prepared.maxTurns, 7);
		assert.match(prepared.prompt, /Length limit: 30 seconds/);
		assert.match(prepared.prompt, /Turn budget: 7 turns in total/);
		assert.match(prepared.prompt, /titled "Limits"/);
	});

	it("prepare refuses when manimgx is unavailable", async () => {
		const tool = animationTool(deps({ ensureProbed: async () => ({ available: false, reason: "not found" }) }));
		await assert.rejects(async () => tool.prepare({ title: "t", brief: "b" }, context), /manimgx is not available on this machine \(not found; install with `uv tool install --python 3.14 manimgx`\)/);
	});
});

describe("formatOutcome", () => {
	const record = () => media.writeRecord("chat_1", "task_1", {
		version: 1, title: "Riemann",
		media: { id: "task_1", width: 1280, height: 720, fps: 30, durationSec: 12.25, bytes: 1000, sourceHash: "h" },
	});

	it("success: steer wording plus card data without the source hash", () => {
		record();
		const out = formatOutcome({ id: "task_1", status: "succeeded", result: { notes: "Area fills at ~8 s." } }, context, deps());
		assert.equal(out.text, `The animation "Riemann" is rendered (12.3 s, silent), verified by storyboard inspection, and playing in the lesson. Maker notes: Area fills at ~8 s..\nThe video has no sound: narrate it in prose — tell the learner what to watch for and when, then reference its moments as you teach.`);
		assert.deepEqual(out.data, { chatId: "chat_1", title: "Riemann", media: { id: "task_1", width: 1280, height: 720, fps: 30, durationSec: 12.25, bytes: 1000 }, notes: "Area fills at ~8 s." });
	});

	it("success without a stored render is reported as a failure", () => {
		media.writeRecord("chat_1", "task_1", { version: 1, title: "Riemann" });
		const out = formatOutcome({ id: "task_1", status: "succeeded", result: { notes: "x" } }, context, deps());
		assert.match(out.text, /could not be made: the rendered video is missing/);
	});

	it("failure prefers the recorded environment reason", () => {
		media.writeRecord("chat_1", "task_1", { version: 1, title: "Riemann" });
		const out = formatOutcome({ id: "task_1", status: "failed", error: { code: "no_result", message: "no result" } }, context, deps({ fatalReason: () => "no GPU adapter" }));
		assert.equal(out.text, `The animation "Riemann" could not be made: no GPU adapter. Fall back to prose, a visual figure or mermaid; if the brief was the problem, re-call ${TOOL_NAME} with a tighter one.`);
		assert.deepEqual(out.data, { chatId: "chat_1", title: "Riemann", failed: true, status: "failed", notes: "FAILED: no GPU adapter" });
	});

	it("interrupted names the restart; cancelled uses the abort wording", () => {
		const interrupted = formatOutcome({ id: "task_1", status: "interrupted", error: { code: "interrupted", message: "x" } }, context, deps());
		assert.match(interrupted.text, /"Animation" could not be made: the app restarted or the plugin was disabled/);
		const cancelled = formatOutcome({ id: "task_1", status: "cancelled", error: { code: "cancelled", message: "x" } }, context, deps());
		assert.equal(cancelled.text, CANCELLED_TEXT);
	});
});
