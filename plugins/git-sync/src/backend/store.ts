import * as fs from "node:fs";
import * as path from "node:path";
import { DEFAULT_SETTINGS, EMPTY_STATUS, parseSettings, type GitSyncSettings, type GitSyncStatus } from "../shared.ts";

function writeAtomic(file: string, value: unknown): void {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
	fs.writeFileSync(temp, `${JSON.stringify(value, null, "\t")}\n`);
	fs.renameSync(temp, file);
}

/** <dataDirectory>/settings.json. Absent = defaults; malformed/newer is refused (thrown), never overwritten. */
export function createSettingsStore(dataDirectory: string) {
	const file = path.join(dataDirectory, "settings.json");
	return {
		read(): GitSyncSettings {
			let raw: string;
			try { raw = fs.readFileSync(file, "utf8"); }
			catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return { ...DEFAULT_SETTINGS }; throw error; }
			return parseSettings(JSON.parse(raw));
		},
		write(settings: GitSyncSettings): GitSyncSettings {
			const next = parseSettings(settings);
			writeAtomic(file, next);
			return next;
		},
	};
}
export type SettingsStore = ReturnType<typeof createSettingsStore>;

function isStatus(value: unknown): value is GitSyncStatus {
	const v = value as Record<string, unknown> | null;
	return !!v && typeof v === "object" && v.version === 1 && Array.isArray(v.conflicts) && Array.isArray(v.warnings)
		&& typeof v.paused === "boolean" && typeof v.configured === "boolean";
}

/** <dataDirectory>/status.json. Rebuildable: absent/malformed = EMPTY_STATUS. */
export function createStatusStore(dataDirectory: string) {
	const file = path.join(dataDirectory, "status.json");
	return {
		read(): GitSyncStatus {
			try {
				const value = JSON.parse(fs.readFileSync(file, "utf8")) as unknown;
				if (isStatus(value)) return { ...EMPTY_STATUS, ...value, pendingReload: value.pendingReload ?? null };
			} catch { /* rebuildable */ }
			return { ...EMPTY_STATUS, conflicts: [], warnings: [] };
		},
		write(status: GitSyncStatus): GitSyncStatus {
			writeAtomic(file, status);
			return status;
		},
	};
}
export type StatusStore = ReturnType<typeof createStatusStore>;
