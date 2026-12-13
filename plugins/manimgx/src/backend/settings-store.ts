import * as fs from "node:fs";
import * as path from "node:path";
import { DEFAULT_SETTINGS, parseSettings, type ManimgxSettings } from "../shared.ts";

/** <dataDirectory>/settings.json, atomically written. Absent = defaults.
 *  A malformed or newer file is refused (thrown), never overwritten. */
export function createSettingsStore(dataDirectory: string) {
	const file = path.join(dataDirectory, "settings.json");
	return {
		read(): ManimgxSettings {
			let raw: string;
			try { raw = fs.readFileSync(file, "utf8"); }
			catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return { ...DEFAULT_SETTINGS }; throw error; }
			return parseSettings(JSON.parse(raw));
		},
		/** Merge a partial change over the current settings, validate, persist. */
		write(patch: unknown): ManimgxSettings {
			if (!patch || typeof patch !== "object" || Array.isArray(patch)) throw new Error("Settings change must be an object");
			const next = parseSettings({ ...this.read(), ...(patch as object), version: 1 });
			fs.mkdirSync(dataDirectory, { recursive: true });
			const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
			fs.writeFileSync(temp, `${JSON.stringify(next, null, "\t")}\n`);
			fs.renameSync(temp, file);
			return next;
		},
	};
}
export type SettingsStore = ReturnType<typeof createSettingsStore>;
