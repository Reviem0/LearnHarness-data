import type { PluginFrontendContext, PluginToolRenderProps } from "learnharness-plugin-api";
import {
	INSTALL_COMMAND, NUMBER_BOUNDS, QUALITIES, RENDER, TOOL_NAME, numberProblem,
	type AnimationCardData, type ManimgxSettings, type ManimgxStatus, type NumberSetting,
} from "./shared.ts";

type SettingsView = { settings: ManimgxSettings | null; error?: string; status: ManimgxStatus; vision: { provider: string; id: string } | null };

function el<K extends keyof HTMLElementTagNameMap>(doc: Document, tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
	const node = doc.createElement(tag);
	if (className) node.className = className;
	if (text !== undefined) node.textContent = text;
	return node;
}

function isCardData(value: unknown): value is AnimationCardData {
	const v = value as Record<string, unknown> | null;
	return !!v && typeof v === "object" && typeof v.chatId === "string" && typeof v.title === "string"
		&& (v.failed === true ? typeof v.notes === "string" : !!v.media && typeof v.media === "object");
}

function slug(title: string): string {
	return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "animation";
}

function base64Bytes(data: string): Uint8Array<ArrayBuffer> {
	const binary = atob(data);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}

function download(doc: Document, url: string, name: string): void {
	const a = el(doc, "a");
	a.href = url;
	a.download = name;
	a.rel = "noopener";
	doc.body.append(a);
	a.click();
	a.remove();
}

const VIDEO_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>';
const CODE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>';

function mountCard(ctx: PluginFrontendContext, container: HTMLElement, tool: PluginToolRenderProps): () => void {
	const doc = container.ownerDocument;
	const { signal } = tool;
	const root = el(doc, "div", "lh-manimgx");
	container.append(root);
	const urls: string[] = [];
	const cleanup = () => { for (const url of urls) URL.revokeObjectURL(url); container.replaceChildren(); };

	if (!tool.background) {
		// The original call: its result is only the dispatch acknowledgement.
		const title = (tool.input as { title?: unknown } | undefined)?.title;
		const header = el(doc, "div", "lh-manimgx-header");
		header.append(el(doc, "span", "lh-manimgx-kind", "animation"));
		if (typeof title === "string") header.append(el(doc, "span", "lh-manimgx-title", title));
		root.append(header);
		const line = tool.state === "output-error" ? (tool.errorText || "The animation could not be dispatched.")
			: tool.state === "output-available" ? "Making an animation… it plays here in the lesson when ready."
			: "Preparing the animation…";
		root.append(el(doc, "p", "lh-manimgx-note", line));
		return cleanup;
	}

	const data = tool.output;
	if (!isCardData(data)) {
		root.append(el(doc, "p", "lh-manimgx-note", "Animation finished, but the result could not be displayed."));
		return cleanup;
	}
	const header = el(doc, "div", "lh-manimgx-header");
	const heading = el(doc, "div", "lh-manimgx-heading");
	heading.append(el(doc, "span", "lh-manimgx-kind", "animation"), el(doc, "span", "lh-manimgx-title", data.title));
	const actions = el(doc, "div", "lh-manimgx-actions");
	header.append(heading, actions);
	root.append(header);

	if ("failed" in data) {
		const p = el(doc, "p", "lh-manimgx-note");
		p.append(el(doc, "span", "lh-manimgx-failed", data.status === "cancelled" ? "cancelled" : "failed"), doc.createTextNode(data.notes));
		root.append(p);
		return cleanup;
	}

	const { media, chatId } = data;
	const ref = { chatId, mediaId: media.id };
	const sceneHost = el(doc, "span"), videoHost = el(doc, "span");
	actions.append(sceneHost, videoHost);
	ctx.ui.mountButton(sceneHost, {
		label: "Download scene (.py)", icon: CODE_ICON, iconOnly: true, variant: "ghost", size: "icon-sm", title: "Download scene (.py)",
		onClick: async () => {
			const source = await ctx.call<string>("sceneSource", ref);
			const url = URL.createObjectURL(new Blob([source], { type: "text/x-python" }));
			urls.push(url);
			download(doc, url, `${slug(data.title)}.py`);
		},
	}, { signal });
	const videoButton = ctx.ui.mountButton(videoHost, {
		label: "Download video (.mp4)", icon: VIDEO_ICON, iconOnly: true, variant: "ghost", size: "icon-sm", title: "Download video (.mp4)", disabled: true,
		onClick: () => { if (blobUrl) download(doc, blobUrl, `${slug(data.title)}.mp4`); },
	}, { signal });

	const stage = el(doc, "div", "lh-manimgx-stage");
	stage.style.aspectRatio = `${media.width} / ${media.height}`;
	const status = el(doc, "p", "lh-manimgx-loading", "Loading video…");
	stage.append(status);
	root.append(stage);

	let blobUrl: string | null = null;
	void (async () => {
		try {
			const info = await ctx.call<{ bytes: number; chunks: number }>("mediaInfo", ref);
			const parts: Uint8Array<ArrayBuffer>[] = [];
			for (let index = 0; index < info.chunks; index++) {
				if (signal.aborted) return;
				parts.push(base64Bytes(await ctx.call<string>("mediaChunk", { ...ref, index })));
				status.textContent = `Loading video… ${Math.round(((index + 1) / info.chunks) * 100)}%`;
			}
			await import("media-chrome");
			if (signal.aborted) return;
			blobUrl = URL.createObjectURL(new Blob(parts, { type: "video/mp4" }));
			urls.push(blobUrl);
			const controller = el(doc, "media-controller" as "div", "lh-manimgx-player");
			const video = el(doc, "video");
			video.slot = "media";
			video.src = blobUrl;
			video.preload = "metadata";
			video.playsInline = true;
			video.muted = true;
			const bar = el(doc, "media-control-bar" as "div");
			const rate = el(doc, "media-playback-rate-button" as "div");
			rate.setAttribute("rates", "0.5 0.75 1 1.25 1.5");
			const time = el(doc, "media-time-display" as "div");
			time.setAttribute("showduration", "");
			bar.append(el(doc, "media-play-button" as "div"), el(doc, "media-time-range" as "div"), time, rate, el(doc, "media-fullscreen-button" as "div"));
			controller.append(video, bar);
			stage.replaceChildren(controller);
			videoButton.update({ disabled: false });
		} catch (error) {
			if (signal.aborted) return;
			status.textContent = `The video could not be loaded: ${error instanceof Error ? error.message : String(error)}`;
		}
	})();
	return cleanup;
}

function mountSettings(ctx: PluginFrontendContext, container: HTMLElement, signal: AbortSignal): () => void {
	const doc = container.ownerDocument;
	const root = el(doc, "div", "lh-manimgx-settings");
	container.append(root);
	const statusHost = el(doc, "div"), recheckHost = el(doc, "div", "lh-manimgx-row");
	const modelSection = el(doc, "div", "lh-manimgx-model");
	const modelLabel = el(doc, "div", "lh-manimgx-label", "Animation model");
	const modelHint = el(doc, "p", "lh-manimgx-hint");
	const pickerHost = el(doc, "div"), clearHost = el(doc, "div", "lh-manimgx-row");
	modelSection.append(modelLabel, modelHint, pickerHost, clearHost);
	const rowsHost = el(doc, "div"), errorLine = el(doc, "p", "lh-manimgx-error");
	root.append(statusHost, recheckHost, modelSection, rowsHost, errorLine);

	let view: SettingsView | null = null;
	const statusMd = ctx.ui.mountMarkdown(statusHost, { text: "Checking for manimgx…" }, { signal });
	const statusText = (s: ManimgxStatus) => s.available
		? `**manimgx found** — ${s.version ?? "version unknown"}${s.binary ? ` (\`${s.binary}\`)` : ""}. The teacher can dispatch animations.`
		: `**manimgx not found** — the animation tool is withheld from the teacher.\n\nInstall it with \`${INSTALL_COMMAND}\`, then re-check.${s.reason ? `\n\nReason: ${s.reason}` : ""}`;
	ctx.ui.mountButton(recheckHost, { label: "Re-check", variant: "outline", size: "sm", onClick: async () => apply(await ctx.call<SettingsView>("recheck")) }, { signal });

	const picker = ctx.ui.mountModelPicker(pickerHost, {
		value: undefined,
		onChange: async value => { await save({ model: { provider: value.provider, id: value.id } }); },
	}, { signal });
	const clear = ctx.ui.mountButton(clearHost, { label: "Use the vision slot", variant: "outline", size: "sm", disabled: true, onClick: () => save({ model: null }) }, { signal });

	const numberRow = (key: NumberSetting, label: string, description: string, s: ManimgxSettings) => ({
		key, type: "number" as const, label, description, value: s[key], min: NUMBER_BOUNDS[key].min, max: NUMBER_BOUNDS[key].max, step: 1,
		validate: (value: number) => numberProblem(key, value),
		onChange: async (value: number) => { await save({ [key]: value }); },
	});
	const rowsFor = (s: ManimgxSettings) => [
		{
			key: "quality", type: "dropdown" as const, label: "Final quality", description: "Resolution and frame rate of the rendered video (new animations only).",
			value: s.quality, options: QUALITIES.map(q => ({ value: q, label: RENDER[q].label })),
			onChange: async (value: string) => { await save({ quality: value }); },
		},
		numberRow("maxIterations", "Model iterations", "Most assistant turns the animation maker may take, including corrections.", s),
		numberRow("inspectTimeoutSec", "Inspect timeout (s)", "Wall-clock limit for one `manimgx inspect` run.", s),
		numberRow("renderTimeoutSec", "Render timeout (s)", "Wall-clock limit for the final `manimgx render`.", s),
		numberRow("maxDurationSec", "Maximum length (s)", "Longest animation the maker may deliver.", s),
	];
	let rows: ReturnType<PluginFrontendContext["ui"]["mountSettingsRows"]> | null = null;

	function apply(next: SettingsView) {
		if (signal.aborted) return;
		view = next;
		statusMd.update({ text: statusText(next.status) });
		errorLine.textContent = next.error ? `Settings file could not be read and will not be overwritten: ${next.error}` : "";
		const s = next.settings;
		const fallback = next.vision ? `${next.vision.provider} / ${next.vision.id}` : "not set";
		modelHint.textContent = s?.model
			? `Using the model chosen here. Clear it to use the vision slot (currently ${fallback}).`
			: `Using the vision slot (currently ${fallback}). Choose a model to override it for animations only.`;
		picker.update({ value: s?.model ?? undefined, disabled: !s });
		clear.update({ disabled: !s?.model });
		if (!s) { rows?.dispose(); rows = null; return; }
		if (rows) rows.update({ rows: rowsFor(s) });
		else rows = ctx.ui.mountSettingsRows(rowsHost, { rows: rowsFor(s) }, { signal });
	}
	async function save(patch: Record<string, unknown>) {
		const settings = await ctx.call<ManimgxSettings>("setSettings", patch);
		if (view) apply({ ...view, settings });
	}
	ctx.call<SettingsView>("getSettings").then(apply, error => {
		if (!signal.aborted) errorLine.textContent = `Could not load settings: ${error instanceof Error ? error.message : String(error)}`;
	});
	return () => container.replaceChildren();
}

export function activate(ctx: PluginFrontendContext) {
	ctx.registerToolRenderer({
		toolName: TOOL_NAME,
		backgroundPresentation: "card",
		mount: (container, tool) => mountCard(ctx, container, tool),
	});
	ctx.registerSettings((container, signal) => mountSettings(ctx, container, signal));
}
