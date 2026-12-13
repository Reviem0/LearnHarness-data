/**
 * Plugin-owned media: <dataDirectory>/media/<chatId>/<taskId>.{mp4,py,json}.
 * Ids are validated token shapes, never raw paths. The JSON sidecar holds
 * the card facts (title, media metadata, scene hash) so format() can read
 * them without side effects and the frontend can fetch chunks by id.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { CHUNK_BYTES, isSafeId, type MediaInfo } from "../shared.ts";

export interface MediaRecord {
	version: 1;
	title: string;
	/** Present once a render succeeded. */
	media?: MediaInfo & { sourceHash: string };
}

export interface MediaStore {
	writeRecord(chatId: string, taskId: string, record: MediaRecord): void;
	readRecord(chatId: string, taskId: string): MediaRecord | null;
	/** Move a rendered MP4 in and save its scene source. */
	saveRender(chatId: string, taskId: string, mp4File: string, scene: string): number;
	/** Delete the MP4/scene of an unsuccessful task; the small record stays. */
	removeRender(chatId: string, taskId: string): void;
	readScene(chatId: string, taskId: string): string | null;
	chunkCount(chatId: string, taskId: string): { bytes: number; chunks: number; chunkBytes: number } | null;
	readChunk(chatId: string, taskId: string, index: number): string;
	/** Delete every media/<chatId>/ whose session no longer exists. */
	sweepOrphans(sessionExists: (chatId: string) => boolean): string[];
}

function ids(chatId: string, taskId: string): void {
	if (!isSafeId(chatId) || !isSafeId(taskId)) throw new Error("Invalid media id");
}

function atomicWrite(file: string, data: string | Buffer): void {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
	fs.writeFileSync(temp, data);
	fs.renameSync(temp, file);
}

export function createMediaStore(dataDirectory: string): MediaStore {
	const root = path.join(dataDirectory, "media");
	const file = (chatId: string, taskId: string, ext: "mp4" | "py" | "json") => {
		ids(chatId, taskId);
		return path.join(root, chatId, `${taskId}.${ext}`);
	};
	return {
		writeRecord(chatId, taskId, record) {
			atomicWrite(file(chatId, taskId, "json"), `${JSON.stringify(record, null, "\t")}\n`);
		},
		readRecord(chatId, taskId) {
			let raw: string;
			try { raw = fs.readFileSync(file(chatId, taskId, "json"), "utf8"); }
			catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
			const value = JSON.parse(raw) as MediaRecord;
			if (value?.version !== 1 || typeof value.title !== "string") throw new Error("Unreadable media record");
			return value;
		},
		saveRender(chatId, taskId, mp4File, scene) {
			const target = file(chatId, taskId, "mp4");
			fs.mkdirSync(path.dirname(target), { recursive: true });
			const temp = `${target}.${process.pid}.tmp`;
			fs.copyFileSync(mp4File, temp);
			fs.renameSync(temp, target);
			atomicWrite(file(chatId, taskId, "py"), scene);
			return fs.statSync(target).size;
		},
		removeRender(chatId, taskId) {
			fs.rmSync(file(chatId, taskId, "mp4"), { force: true });
			fs.rmSync(file(chatId, taskId, "py"), { force: true });
		},
		readScene(chatId, taskId) {
			try { return fs.readFileSync(file(chatId, taskId, "py"), "utf8"); }
			catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
		},
		chunkCount(chatId, taskId) {
			try {
				const { size } = fs.statSync(file(chatId, taskId, "mp4"));
				return { bytes: size, chunks: Math.ceil(size / CHUNK_BYTES), chunkBytes: CHUNK_BYTES };
			} catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
		},
		readChunk(chatId, taskId, index) {
			if (!Number.isInteger(index) || index < 0) throw new Error("Invalid chunk index");
			const target = file(chatId, taskId, "mp4");
			const fd = fs.openSync(target, "r");
			try {
				const { size } = fs.fstatSync(fd);
				const start = index * CHUNK_BYTES;
				if (start >= size) throw new Error("Chunk index out of range");
				const buffer = Buffer.alloc(Math.min(CHUNK_BYTES, size - start));
				fs.readSync(fd, buffer, 0, buffer.length, start);
				return buffer.toString("base64");
			} finally { fs.closeSync(fd); }
		},
		sweepOrphans(sessionExists) {
			let entries: fs.Dirent[];
			try { entries = fs.readdirSync(root, { withFileTypes: true }); }
			catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return []; throw error; }
			const removed: string[] = [];
			for (const entry of entries) {
				// Only plain directories with a valid id; never follow symlinks or touch unknown names.
				if (!entry.isDirectory() || !isSafeId(entry.name)) continue;
				let exists: boolean;
				try { exists = sessionExists(entry.name); } catch { continue; }
				if (exists) continue;
				fs.rmSync(path.join(root, entry.name), { recursive: true, force: true });
				removed.push(entry.name);
			}
			return removed;
		},
	};
}
