# ManimGX Animations

A community LearnHarness plugin that gives the teacher a `manimgx_animation` tool for ideas the
learner should *watch* unfold: processes, transformations, derivations, constructions and 3D
structure. A background worker writes a [ManimGX](https://github.com/academa-labs/manimgx) scene,
checks it with `manimgx inspect`, looks at the storyboard, fixes it, renders a silent MP4, and the
lesson plays it.

## Requirements

- LearnHarness 0.7.0 or newer.
- ManimGX installed by you: `uv tool install --python 3.14 manimgx`. The plugin looks on `PATH` and
  in uv's tool directory (`~/.local/bin`, or `%USERPROFILE%\.local\bin` on Windows). Without it, the
  tool is withheld from the teacher.
- A vision-capable model: the host's **vision** model slot, or a model chosen in this plugin's
  settings. The worker reads storyboard images.

## Build and install

From a LearnHarness checkout:

```sh
cd plugins/manimgx
npm run sdk        # portable type-only SDK into .sdk/
npm install
npm run build      # writes dist/
```

Copy `dist/` to `<plugins-directory>/manimgx/dist/`, or build directly inside
`<plugins-directory>/manimgx/`. Then refresh **Settings → Community plugins** and enable
**ManimGX Animations**. Restart LearnHarness after updating code that is already loaded.

## How it works

1. The teacher calls `manimgx_animation({title, brief})`. It returns at once and the turn continues.
2. A plugin worker with tools `write_scene`, `edit_scene`, `inspect_scene` and `render_scene`
   authors the scene. Every scene passes a static pre-check before anything runs.
   - `render_scene` refuses unless the **current** source inspected cleanly: exit 0, a storyboard
     returned to the model, and within the length limit.
   - `submit_result` is refused unless the current source rendered successfully.
3. The result arrives as a later message. The card plays the video with media-chrome controls and
   offers downloads of the MP4 and `scene.py`.

## Settings

| Setting | Default | Meaning |
| --- | --- | --- |
| Animation model | vision slot | Worker model override |
| Final quality | 720p · 30 fps | Or 1080p · 60 fps |
| Model iterations | 10 (2–50) | Most assistant turns, including corrections |
| Inspect timeout | 120 s (10–1800) | Per `manimgx inspect` |
| Render timeout | 300 s (30–3600) | Per `manimgx render` |
| Maximum length | 90 s (5–600) | Longest deliverable animation |

Changes apply to animations dispatched afterwards.

## Data

| Path under `data/` | Contents |
| --- | --- |
| `settings.json` | Settings, version 1. A newer or malformed file is refused, never overwritten. |
| `media/<sessionId>/<taskId>.mp4`, `.py`, `.json` | Rendered video, scene source and card record |
| `tasks/`, `usage.jsonl` | Host-owned worker records and model usage |

## Safety

Plugins are trusted local code. The scene guardrails are defense in depth, not a sandbox:

- a static import and builtin pre-check (allowed imports: `manimgx`, `math`, `numpy`, `typing`,
  `itertools`, `functools`, `dataclasses`, `random`, `colorsys`)
- a fresh temporary working directory for each task
- an allowlisted environment, with no API keys or `LH_*` variables
- wall-clock timeouts that kill the whole process tree
- one manimgx process at a time

## Limits

- **Restarts interrupt.** An animation still running when the app restarts or the plugin is
  disabled is interrupted, not re-run. The teacher receives a failure.
- **Deleted sessions.** No deletion event exists, so videos of deleted sessions are removed the next
  time the backend activates (server start or enable).
- **Whole-file loading.** The card fetches the MP4 through the plugin call bridge in 1 MiB chunks and
  plays it from memory. Videos are not streamed.
- **No sound.** Narration and sound are not supported. The teacher narrates in prose.
