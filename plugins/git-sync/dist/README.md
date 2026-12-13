# Git Sync

A community LearnHarness plugin that syncs the learning-data folder with a git remote, so the same
lessons, graph, settings and plugins are available on several devices. It commits local changes,
fetches the remote, merges file by file with rules suited to each kind of record, applies the
result carefully, and pushes.

> **This plugin deliberately breaks the plugin contract.** Plugins are meant to *never write core
> learning files* (`chats/`, `graph/`, `settings.json`, …). Pulling from a remote has to rewrite
> them, underneath the running server. Install it only if you accept that risk. To keep it small:
>
> - **Idle gating.** Automatic syncs run only when no turn, compaction or job is running.
>   "Sync now" refuses while one is.
> - **Append-only ledger apply.** When the remote only *added* graph ledger lines, they are appended,
>   which is safe while extraction appends at the same time. A ledger merge that needs deletions is
>   rewritten only after extraction activity has been quiet for 60 s.
> - **Apply only if unchanged.** Every other file is replaced only if it still has exactly the
>   contents that were just committed. If the app changed it meanwhile, the sync is deferred.
> - **Nothing written on conflict.** The merge is computed entirely inside git first; working files
>   are touched only once every path has resolved.
> - **Local commit before every merge.** Your local state is always committed before merging, so
>   `git reflog` in the data folder can restore any earlier state.

## Requirements

- LearnHarness 0.7.0 or newer, with this plugin installed and enabled on every device.
- git installed. The plugin looks on `PATH`, then in the standard install locations (the packaged
  app starts with a minimal `PATH`).
- A git remote you can push to. Keep it **private**: see [Limitations](#limitations).
- Authentication through your system git credentials (Git Credential Manager, an SSH agent or
  keys). The plugin never stores secrets and never prompts. Git runs non-interactively, so missing
  credentials fail with a clear message instead of hanging.

## Build and install

From a LearnHarness checkout:

```sh
cd plugins/git-sync
npm run sdk        # portable type-only SDK into .sdk/
npm install
npm run build      # writes dist/
```

Install with the local installer (`node ../../scripts/install-plugin-local.mjs "<plugins-directory>"`),
or copy `dist/` to `<plugins-directory>/git-sync/dist/`. Then refresh **Settings → Community
plugins** and enable **Git Sync**. Do this on every device. Restart LearnHarness after updating
code that is already loaded.

## Setup

1. On each device, open the plugin's settings and set **Remote URL** and **Branch** (default `main`).
2. Press **Sync now**.

The first sync turns the data folder into a git repository (`data/.git`) and pushes it. When a
second device that already has its own data joins a remote with history, both are kept: the local
data is committed first, then merged with the remote using the rules below.

**First join.** The two devices share no history yet, so files such as `settings.json` and
`plugins-state.json` almost always differ. On this first join only, those "everything else" files
take the **remote** version, and this device's copy is saved first under
`plugins/git-sync/data/join-backup/<time>/<same path>` (in the data folder; never synced). The
status line names the backup folder. Graph ledgers and chats/jobs/positions keep their normal
rules on the first join, so an `updatedAt` tie there still stops the sync.

## What is synced

Everything in the data folder, except:

| Excluded | Why |
| --- | --- |
| `debug/`, `model-catalog.json` | Debug captures and a cache |
| `*.tmp-*` | Leftovers from interrupted atomic writes |
| `node_modules/`, `.sdk/` | Plugin build dependencies |
| `plugins/git-sync/data/` | This device's remote, branch and sync status |
| `auth.json`, `*credentials*.json`, `.env*` | A safeguard against secrets |
| `jobs/*.json` that are still running or waiting to deliver | Held back until the job finishes (see below) |

**Unfinished background jobs are held back.** A job record whose status is `running`, whose
result is still waiting to be delivered, or that can't be read, is not committed; the last
committed version stays in the repository until the job finishes, and the next sync after that
commits it. Otherwise the other device's job recovery would treat it as a crashed job and run it
again, or deliver its result into the chat a second time.

Each plugin's own `.gitignore` is respected, **except** that `plugins/<id>/dist/` and
`plugins/<id>/data/` are always included, so plugins arrive built and ready to run. A plugin folder
that is its own git clone syncs only its `dist/` and `data/`; its source has its own remote, and the
status line warns about it.

Your API keys and sign-ins (`auth.json`, `chatgpt-credentials.json`) live next to the data folder,
not inside it, and are never synced. Sign in on each device.

## When it syncs

- **At startup**, once nothing is busy.
- **30 s after each settled turn**, when idle (if auto-sync is on).
- **Sync now**, from the sidebar or the settings page. It refuses while a turn, compaction or
  background job is running; try again when it finishes.

If a push is rejected because the other device pushed first, Git Sync merges (when idle) and pushes
again, up to 3 times.

## Merge rules

Files changed on only one side take that side's version. Files changed on **both** sides since the
last common commit follow these rules, whether or not git itself would see a conflict:

| Files | Rule |
| --- | --- |
| `graph/nodes.jsonl`, `chains.jsonl`, `sessions.jsonl`, `coverage.jsonl` | 3-way line merge: keep lines both sides have, plus lines either side added; lines either side deleted stay deleted |
| `chats/*.json`, `jobs/*.json`, `graph/positions.json` | The newer `updatedAt` wins. Edited on one side and deleted on the other keeps the edited file. A tie, or a missing or unreadable `updatedAt`, is a conflict |
| Everything else (`settings.json`, sources, prompts, themes, `plugins-state.json`, plugin files) | Different contents on both sides is a conflict (except on the [first join](#setup): the remote version wins and the local copy is backed up) |

## Conflicts

On a conflict nothing is written, the settings page lists the conflicting files, and automatic
sync is paused until a manual **Sync now** succeeds. To resolve by hand:

1. Close LearnHarness.
2. Open a terminal in the data folder and run
   `git merge --allow-unrelated-histories origin/<branch>` (the flag is harmless when the
   histories are related). Fix the listed files (remove the conflict markers), then run
   `git add -A` and `git commit`.
3. Reopen LearnHarness and press **Sync now**.

## After a sync

Open windows don't notice files that changed underneath them. When a sync brought in changes, a
**Reload synced data** sidebar action appears; use it when convenient. If the sync changed plugin
code or `plugins-state.json`, restart LearnHarness to load the updated plugins.

## Limitations

- Files attached to a session are stored as local paths. The other device needs the same file at
  the same path. (Displayed or annotated pictures are stored in the chat and do sync.)
- Use the same LearnHarness version on all devices. Graph data carries a format stamp that an older
  app may refuse.
- External tools used by plugins (for example `manimgx`) must be installed on each device.
- Commits are authored as `LearnHarness (<hostname>) <git-sync@localhost>`, so your device's
  hostname is visible in the remote's history.
- Keep the remote private. It contains your full learning history and your installed plugin code.

## Development

```sh
npm run typecheck
npm test
```
