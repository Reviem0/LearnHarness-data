/**
 * The animation worker's tools and gates, against a fake ManimgxApi (no
 * Python, no GPU). Pins: render needs a clean inspection of the CURRENT
 * source; submit needs a render of the CURRENT source; problems go back to
 * the model as tool errors; settle cleanup removes temp/unsuccessful media.
 */
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { AgentTool } from "@earendil-works/pi-agent-core";
import type { PluginTaskOutcome } from "learnharness-plugin-api";
import type { InspectRun, ManimgxApi, RenderRun } from "../src/backend/manimgx.ts";
import { createMediaStore } from "../src/backend/media.ts";
import { createAnimationWorker, hashScene, type WorkerInput } from "../src/backend/worker.ts";

const SCENE = `import manimgx as m\n\nclass Demo(m.Scene):\n    def construct(self) -> None:\n        self.play(m.Create(m.Circle()))\n`;
const PNG = Buffer.from("89504e470d0a1a0a", "hex");

/** A minimal buffer whose mvhd box declares `seconds` at timescale 1000. */
export function mp4(seconds: number): Buffer {
	const box = Buffer.alloc(40);
	box.writeUInt32BE(40, 0);
	box.write("mvhd", 4, "latin1");
	box.writeUInt8(0, 8);
	box.writeUInt32BE(1000, 20);
	box.writeUInt32BE(Math.round(seconds * 1000), 24);
	return box;
}

interface Fake extends ManimgxApi { inspects: number; renders: number; nextInspect: Partial<InspectRun>; nextRender: { exitCode?: number; seconds?: number; stderr?: string; throws?: Error } }
function fakeManimgx(): Fake {
	const fake: Fake = {
		inspects: 0, renders: 0,
		nextInspect: {}, nextRender: {},
		status: () => ({ available: true, version: "manimgx 0.1.1" }),
		ensureProbed: async () => ({ available: true }),
		async inspect() {
			fake.inspects++;
			return { exitCode: 0, stdout: "scene.py: Clean, 3.50 s, 3 plays\n", stderr: "", timedOut: false, sheets: [PNG], ...fake.nextInspect };
		},
		async render({ dir, scene }) {
			fake.renders++;
			const next = fake.nextRender;
			if (next.throws) throw next.throws;
			const file = path.join(dir, `${scene}.mp4`);
			if ((next.exitCode ?? 0) === 0) fs.writeFileSync(file, mp4(next.seconds ?? 3.5));
			const run: RenderRun = { exitCode: next.exitCode ?? 0, stdout: "", stderr: next.stderr ?? "", timedOut: false, ...((next.exitCode ?? 0) === 0 ? { file } : {}) };
			return run;
		},
	};
	return fake;
}

const INPUT: WorkerInput = {
	chatId: "chat_1", title: "Circle", brief: "Draw a circle.",
	render: { width: 1280, height: 720, fps: 30 },
	limits: { inspectTimeoutMs: 1000, renderTimeoutMs: 1000, maxDurationSec: 90 },
	maxTurns: 10,
};

let tmp: string;
let data: string;
let settle: (outcome: PluginTaskOutcome) => void;
let settled: Promise<PluginTaskOutcome>;

function setup(taskId = "task_1", input: WorkerInput = INPUT) {
	const manimgx = fakeManimgx();
	const media = createMediaStore(data);
	const worker = createAnimationWorker({ manimgx, media, tmpRoot: tmp, waitForTask: () => settled });
	const controller = new AbortController();
	const context = { taskId, input, signal: controller.signal };
	const tools = Object.fromEntries(worker.definition.tools!(context).map(t => [t.name, t])) as Record<string, AgentTool<any>>;
	const call = async (name: string, params: Record<string, unknown> = {}) => tools[name]!.execute(`call_${name}`, params as never);
	const text = (r: Awaited<ReturnType<typeof call>>) => r.content.filter(c => c.type === "text").map(c => (c as { text: string }).text).join("\n");
	const validate = () => worker.definition.validateResult!({ notes: "ok" }, context);
	return { manimgx, media, worker, context, tools, call, text, validate };
}

beforeEach(() => {
	tmp = fs.mkdtempSync(path.join(os.tmpdir(), "manimgx-tmp-"));
	data = fs.mkdtempSync(path.join(os.tmpdir(), "manimgx-data-"));
	settled = new Promise(resolve => { settle = resolve; });
});
afterEach(() => {
	fs.rmSync(tmp, { recursive: true, force: true });
	fs.rmSync(data, { recursive: true, force: true });
});

describe("worker gates", () => {
	it("exposes exactly the four scene tools", () => {
		assert.deepEqual(Object.keys(setup().tools).sort(), ["edit_scene", "inspect_scene", "render_scene", "write_scene"]);
	});

	it("happy path: write → inspect (images shown) → render → submit accepted", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		const inspected = await t.call("inspect_scene");
		assert.notEqual(inspected.isError, true);
		assert.equal(inspected.content.filter(c => c.type === "image").length, 1);
		const rendered = await t.call("render_scene");
		assert.notEqual(rendered.isError, true, t.text(rendered));
		assert.doesNotThrow(() => t.validate());
		assert.equal(fs.existsSync(path.join(data, "media", "chat_1", "task_1.mp4")), true);
		assert.equal(t.media.readScene("chat_1", "task_1"), SCENE);
		const record = t.media.readRecord("chat_1", "task_1")!;
		assert.equal(record.title, "Circle");
		assert.deepEqual({ ...record.media, sourceHash: undefined }, { id: "task_1", width: 1280, height: 720, fps: 30, durationSec: 3.5, bytes: 40, sourceHash: undefined });
		assert.equal(record.media!.sourceHash, hashScene(SCENE));
	});

	it("render is refused before a clean inspection of the current source", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		const result = await t.call("render_scene");
		assert.equal(result.isError, true);
		assert.match(t.text(result), /has not inspected cleanly/);
		assert.equal(t.manimgx.renders, 0);
	});

	it("submit is refused without a render, and again after an edit makes the render stale", async () => {
		const t = setup();
		assert.throws(() => t.validate(), /No scene was written/);
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		assert.throws(() => t.validate(), /has not been rendered/);
		await t.call("render_scene");
		t.validate();
		await t.call("edit_scene", { old_text: "m.Circle()", new_text: "m.Square()" });
		assert.throws(() => t.validate(), /has not been rendered/);
		const render = await t.call("render_scene");
		assert.equal(render.isError, true, "an edited scene must be re-inspected before rendering");
	});

	it("layout problems are not clean and block render", async () => {
		const t = setup();
		t.manimgx.nextInspect = { exitCode: 1, stdout: "scene.py: 3.50 s\nlayout: 2 problems\n" };
		await t.call("write_scene", { source: SCENE });
		const result = await t.call("inspect_scene");
		assert.equal(result.isError, true);
		assert.match(t.text(result), /Layout problems were found/);
		assert.equal((await t.call("render_scene")).isError, true);
	});

	it("an over-long inspected scene is not clean", async () => {
		const t = setup();
		t.manimgx.nextInspect = { stdout: "scene.py: Clean, 120.00 s, 3 plays\n" };
		await t.call("write_scene", { source: SCENE });
		const result = await t.call("inspect_scene");
		assert.equal(result.isError, true);
		assert.match(t.text(result), /longer than the 90 s limit/);
	});

	it("an inspection with no storyboard is not clean", async () => {
		const t = setup();
		t.manimgx.nextInspect = { sheets: [] };
		await t.call("write_scene", { source: SCENE });
		assert.equal((await t.call("inspect_scene")).isError, true);
		assert.equal((await t.call("render_scene")).isError, true);
	});

	it("a scene-check refusal never runs manimgx", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE.replace("import manimgx as m", "import manimgx as m\nimport os") });
		const result = await t.call("inspect_scene");
		assert.equal(result.isError, true);
		assert.match(t.text(result), /SCENE CHECK FAILED/);
		assert.equal(t.manimgx.inspects, 0);
	});

	it("render problems (failure, over-long MP4) return to the model and save nothing", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		t.manimgx.nextRender = { exitCode: 1, stderr: "boom" };
		const failed = await t.call("render_scene");
		assert.equal(failed.isError, true);
		assert.match(t.text(failed), /RENDER PROBLEM: the render failed \(exit 1\): boom/);
		t.manimgx.nextRender = { seconds: 95 };
		const long = await t.call("render_scene");
		assert.match(t.text(long), /95\.0 s — longer than the 90 s limit/);
		assert.equal(t.media.chunkCount("chat_1", "task_1"), null);
		assert.throws(() => t.validate(), /has not been rendered/);
	});

	it("a missing GPU is fatal: later tools and submit refuse with the reason", async () => {
		const t = setup();
		t.manimgx.nextInspect = { exitCode: 1, stderr: "RuntimeError: no GPU adapter found" };
		await t.call("write_scene", { source: SCENE });
		const result = await t.call("inspect_scene");
		assert.match(t.text(result), /^FATAL: manimgx found no GPU adapter/);
		assert.equal((await t.call("render_scene")).isError, true);
		assert.throws(() => t.validate(), /no GPU adapter/);
		assert.match(t.worker.fatalReason("task_1")!, /no GPU adapter/);
	});

	it("edit_scene requires exactly one match", async () => {
		const t = setup();
		assert.match(t.text(await t.call("edit_scene", { old_text: "x", new_text: "y" })), /call write_scene first/);
		await t.call("write_scene", { source: SCENE });
		assert.match(t.text(await t.call("edit_scene", { old_text: "Triangle", new_text: "y" })), /not found/);
		assert.match(t.text(await t.call("edit_scene", { old_text: "m.", new_text: "y" })), /appears \d+ times/);
	});

	it("rejects bad inspect times", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		assert.match(t.text(await t.call("inspect_scene", { times: ["soon"] })), /times must be/);
	});

	it("a repeated tools() call for the same task keeps its progress", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		await t.call("render_scene");
		const again = Object.fromEntries(t.worker.definition.tools!(t.context).map(tool => [tool.name, tool]));
		assert.ok(again.render_scene);
		t.validate();
	});

	it("settling unsuccessfully removes the MP4 and the temp directory", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		await t.call("render_scene");
		assert.ok(t.media.chunkCount("chat_1", "task_1"));
		settle({ id: "task_1", status: "failed", error: { code: "max_turns", message: "limit" } });
		await new Promise(resolve => setTimeout(resolve, 10));
		assert.equal(t.media.chunkCount("chat_1", "task_1"), null);
		assert.equal(fs.existsSync(path.join(tmp, "lh-manimgx-task_1")), false);
		assert.equal(t.media.readRecord("chat_1", "task_1")!.title, "Circle", "the small record stays for the failure card");
	});

	it("settling successfully keeps the MP4", async () => {
		const t = setup();
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		await t.call("render_scene");
		settle({ id: "task_1", status: "succeeded", result: { notes: "ok" } });
		await new Promise(resolve => setTimeout(resolve, 10));
		assert.ok(t.media.chunkCount("chat_1", "task_1"));
	});

	it("refuses malformed task input", () => {
		const media = createMediaStore(data);
		const worker = createAnimationWorker({ manimgx: fakeManimgx(), media, tmpRoot: tmp, waitForTask: () => settled });
		for (const input of [{ ...INPUT, chatId: "../x" }, { ...INPUT, maxTurns: 0 }, { ...INPUT, maxTurns: 2.5 }, { ...INPUT, maxTurns: undefined }])
			assert.throws(() => worker.definition.tools!({ taskId: "t", input, signal: new AbortController().signal }), /Invalid animation task input/);
	});
});

describe("turn budget notices", () => {
	const last = (text: string) => text.split("\n\n").at(-1)!;

	it("every result ends with the turns left and what finishing needs", async () => {
		const t = setup();
		assert.equal(last(t.text(await t.call("write_scene", { source: SCENE }))), "About 9 turns left; finishing needs 2 (render_scene, submit_result).");
		const inspected = await t.call("inspect_scene");
		assert.equal(last(t.text(inspected)), "About 8 turns left; finishing needs 2 (render_scene, submit_result).");
		assert.equal(inspected.content.filter(c => c.type === "image").length, 1, "images survive the notice");
		assert.equal(last(t.text(await t.call("render_scene"))), "About 7 turns left; finishing needs 1 (submit_result).");
		assert.equal(last(t.text(await t.call("edit_scene", { old_text: "m.Circle()", new_text: "m.Square()" }))), "About 6 turns left; finishing needs 2 (render_scene, submit_result).");
	});

	it("with two or fewer left, a clean scene is told to render now", async () => {
		const t = setup("task_1", { ...INPUT, maxTurns: 4 });
		await t.call("write_scene", { source: SCENE });
		assert.match(last(t.text(await t.call("inspect_scene"))), /^About 2 turns left; .* The current scene is clean: call render_scene now\./);
	});

	it("with two or fewer left, a rendered scene is told to submit now", async () => {
		const t = setup("task_1", { ...INPUT, maxTurns: 4 });
		await t.call("write_scene", { source: SCENE });
		await t.call("inspect_scene");
		assert.equal(last(t.text(await t.call("render_scene"))), "About 1 turn left; finishing needs 1 (submit_result). Call submit_result now.");
	});

	it("an unclean scene near the end gets only the count, and the count never goes negative", async () => {
		const t = setup("task_1", { ...INPUT, maxTurns: 2 });
		await t.call("write_scene", { source: SCENE });
		await t.call("edit_scene", { old_text: "m.Circle()", new_text: "m.Square()" });
		assert.equal(last(t.text(await t.call("edit_scene", { old_text: "m.Square()", new_text: "m.Circle()" }))), "About 0 turns left; finishing needs 2 (render_scene, submit_result).");
	});
});
