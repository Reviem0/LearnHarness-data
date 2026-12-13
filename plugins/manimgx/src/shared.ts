/**
 * Browser-safe facts shared by the backend and the frontend: tool/worker
 * names, the quality ladder, settings shape/validation and id guards.
 */

export const TOOL_NAME = "manimgx_animation";
export const WORKER_ID = "manimgx-animation";

export const QUALITIES = ["720p30", "1080p60"] as const;
export type Quality = (typeof QUALITIES)[number];
export const RENDER: Readonly<Record<Quality, { width: number; height: number; fps: number; label: string }>> = {
	"720p30": { width: 1280, height: 720, fps: 30, label: "720p · 30 fps" },
	"1080p60": { width: 1920, height: 1080, fps: 60, label: "1080p · 60 fps" },
};

export const INSTALL_COMMAND = "uv tool install --python 3.14 manimgx";

/** Bytes per mediaChunk call (raw bytes, before base64). */
export const CHUNK_BYTES = 1024 * 1024;

export interface ModelChoice { provider: string; id: string }

export interface ManimgxSettings {
	version: 1;
	/** Override for the worker model; null = the host's vision slot. */
	model: ModelChoice | null;
	quality: Quality;
	maxIterations: number;
	inspectTimeoutSec: number;
	renderTimeoutSec: number;
	maxDurationSec: number;
}

export const DEFAULT_SETTINGS: ManimgxSettings = {
	version: 1,
	model: null,
	quality: "720p30",
	maxIterations: 10,
	inspectTimeoutSec: 120,
	renderTimeoutSec: 300,
	maxDurationSec: 90,
};

/** Inclusive integer bounds for the numeric settings rows. */
export const NUMBER_BOUNDS = {
	maxIterations: { min: 2, max: 50 },
	inspectTimeoutSec: { min: 10, max: 1800 },
	renderTimeoutSec: { min: 30, max: 3600 },
	maxDurationSec: { min: 5, max: 600 },
} as const satisfies Record<string, { min: number; max: number }>;
export type NumberSetting = keyof typeof NUMBER_BOUNDS;

export function numberProblem(key: NumberSetting, value: unknown): string | undefined {
	const { min, max } = NUMBER_BOUNDS[key];
	if (typeof value !== "number" || !Number.isInteger(value)) return "Enter a whole number";
	if (value < min || value > max) return `Must be between ${min} and ${max}`;
	return undefined;
}

function isModelChoice(value: unknown): value is ModelChoice {
	if (!value || typeof value !== "object" || Array.isArray(value)) return false;
	const v = value as Record<string, unknown>;
	return Object.keys(v).every(k => k === "provider" || k === "id")
		&& typeof v.provider === "string" && !!v.provider.trim() && typeof v.id === "string" && !!v.id.trim();
}

/** Validate a complete settings object. Throws on anything malformed, and
 *  refuses a newer format rather than rewriting what it does not understand. */
export function parseSettings(value: unknown): ManimgxSettings {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Settings must be an object");
	const v = value as Record<string, unknown>;
	if (typeof v.version === "number" && v.version > 1) throw new Error(`Settings format ${v.version} is newer than this plugin understands`);
	if (v.version !== 1) throw new Error("Settings version must be 1");
	const allowed = new Set(["version", "model", ...Object.keys(DEFAULT_SETTINGS)]);
	for (const key of Object.keys(v)) if (!allowed.has(key)) throw new Error(`Unknown setting: ${key}`);
	if (v.model !== null && !isModelChoice(v.model)) throw new Error("model must be null or {provider, id}");
	if (typeof v.quality !== "string" || !(QUALITIES as readonly string[]).includes(v.quality)) throw new Error(`quality must be one of ${QUALITIES.join(", ")}`);
	for (const key of Object.keys(NUMBER_BOUNDS) as NumberSetting[]) {
		const problem = numberProblem(key, v[key]);
		if (problem) throw new Error(`${key}: ${problem}`);
	}
	return {
		version: 1,
		model: v.model === null ? null : { provider: (v.model as ModelChoice).provider, id: (v.model as ModelChoice).id },
		quality: v.quality as Quality,
		maxIterations: v.maxIterations as number,
		inspectTimeoutSec: v.inspectTimeoutSec as number,
		renderTimeoutSec: v.renderTimeoutSec as number,
		maxDurationSec: v.maxDurationSec as number,
	};
}

/** Chat and task ids name directories/files: a conservative token shape so
 *  no caller-supplied id can ever name a path. */
export function isSafeId(value: unknown): value is string {
	return typeof value === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(value);
}

export interface ManimgxStatus {
	available: boolean;
	version?: string;
	reason?: string;
	binary?: string;
}

/** The media facts of one delivered render. */
export interface MediaInfo {
	id: string;
	width: number;
	height: number;
	fps: number;
	durationSec: number;
	bytes: number;
}

/** Rendered-data shape the background card receives (format().data). */
export type AnimationCardData =
	| { chatId: string; title: string; media: MediaInfo; notes?: string }
	| { chatId: string; title: string; failed: true; status: string; notes: string };
