/** Media chunking/id guards/orphan sweep and settings validation/persistence. */
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import { createMediaStore } from "../src/backend/media.ts";
import { createSettingsStore } from "../src/backend/settings-store.ts";
import { CHUNK_BYTES, DEFAULT_SETTINGS, parseSettings } from "../src/shared.ts";

let dir: string;
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), "manimgx-store-")); });
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }); });

describe("media store", () => {
	it("splits an MP4 into base64 chunks that reassemble exactly", () => {
		const media = createMediaStore(dir);
		const bytes = Buffer.alloc(Math.floor(CHUNK_BYTES * 2.5));
		for (let i = 0; i < bytes.length; i++) bytes[i] = i % 251;
		const source = path.join(dir, "in.mp4");
		fs.writeFileSync(source, bytes);
		assert.equal(media.saveRender("chat_1", "task_1", source, "scene"), bytes.length);
		const info = media.chunkCount("chat_1", "task_1")!;
		assert.deepEqual(info, { bytes: bytes.length, chunks: 3, chunkBytes: CHUNK_BYTES });
		const joined = Buffer.concat([0, 1, 2].map(i => Buffer.from(media.readChunk("chat_1", "task_1", i), "base64")));
		assert.equal(Buffer.compare(joined, bytes), 0);
		assert.throws(() => media.readChunk("chat_1", "task_1", 3), /out of range/);
		assert.throws(() => media.readChunk("chat_1", "task_1", -1), /Invalid chunk index/);
		assert.throws(() => media.readChunk("chat_1", "task_1", 0.5), /Invalid chunk index/);
	});

	it("refuses ids that could name paths", () => {
		const media = createMediaStore(dir);
		for (const bad of ["..", "../x", "a/b", "a\\b", "", "x".repeat(129)]) {
			assert.throws(() => media.chunkCount(bad, "task"), /Invalid media id/);
			assert.throws(() => media.readScene("chat", bad), /Invalid media id/);
		}
	});

	it("returns null for unknown media rather than throwing", () => {
		const media = createMediaStore(dir);
		assert.equal(media.chunkCount("chat", "task"), null);
		assert.equal(media.readScene("chat", "task"), null);
		assert.equal(media.readRecord("chat", "task"), null);
	});

	it("sweeps only valid directories of sessions that no longer exist", () => {
		const media = createMediaStore(dir);
		const root = path.join(dir, "media");
		for (const name of ["alive", "gone", "unsure"]) fs.mkdirSync(path.join(root, name), { recursive: true });
		fs.mkdirSync(path.join(root, "bad name"));
		fs.writeFileSync(path.join(root, "stray-file"), "x");
		const removed = media.sweepOrphans(id => {
			if (id === "unsure") throw new Error("lookup failed");
			return id === "alive";
		});
		assert.deepEqual(removed, ["gone"]);
		assert.deepEqual(fs.readdirSync(root).sort(), ["alive", "bad name", "stray-file", "unsure"]);
	});

	it("sweeping without a media directory is a no-op", () => {
		assert.deepEqual(createMediaStore(dir).sweepOrphans(() => false), []);
	});
});

describe("settings", () => {
	it("defaults when absent", () => {
		assert.deepEqual(createSettingsStore(dir).read(), DEFAULT_SETTINGS);
	});

	it("merges a valid change and persists it", () => {
		const store = createSettingsStore(dir);
		store.write({ quality: "1080p60", maxDurationSec: 30, model: { provider: "p", id: "m" } });
		assert.deepEqual(createSettingsStore(dir).read(), { ...DEFAULT_SETTINGS, quality: "1080p60", maxDurationSec: 30, model: { provider: "p", id: "m" } });
		store.write({ model: null });
		assert.equal(store.read().model, null);
	});

	it("rejects invalid changes without writing", () => {
		const store = createSettingsStore(dir);
		assert.throws(() => store.write({ maxIterations: 1 }), /between 2 and 50/);
		assert.throws(() => store.write({ inspectTimeoutSec: 12.5 }), /whole number/);
		assert.throws(() => store.write({ quality: "4k" }), /quality must be/);
		assert.throws(() => store.write({ model: { provider: "p" } }), /model must be/);
		assert.throws(() => store.write({ surprise: true }), /Unknown setting/);
		assert.throws(() => store.write([]), /must be an object/);
		assert.equal(fs.existsSync(path.join(dir, "settings.json")), false);
	});

	it("refuses a newer settings file and never overwrites it", () => {
		const file = path.join(dir, "settings.json");
		fs.writeFileSync(file, JSON.stringify({ ...DEFAULT_SETTINGS, version: 2 }));
		const store = createSettingsStore(dir);
		assert.throws(() => store.read(), /newer than this plugin understands/);
		assert.throws(() => store.write({ quality: "1080p60" }), /newer/);
		assert.equal(JSON.parse(fs.readFileSync(file, "utf8")).version, 2);
	});

	it("parseSettings requires every field", () => {
		const { maxIterations: _omit, ...partial } = DEFAULT_SETTINGS;
		assert.throws(() => parseSettings(partial), /maxIterations/);
	});
});
