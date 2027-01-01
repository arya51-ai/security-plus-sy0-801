# Security+ Study app

Run these commands from the repository root with Node 22.13 or newer:

```sh
npm ci --prefix app
npm ci --prefix tools
npm --prefix tools run build
npm --prefix app run dev
```

`tools/build.cjs` validates the notes and exercises and writes `app/src/generated/`. Run it again after editing content. `tools/pack.cjs` builds the React app, embeds the bank and license notices, and writes `canvas.html`. That file is also the desktop entry point. Commit the rebuilt file with any content or interface changes.

## Checks

```sh
npm --prefix tools exec -- playwright install chromium
npm --prefix tools test
node tools/build.cjs --public --check
npm --prefix desktop run smoke
```

If Chrome is already installed, set `CHROME` to its executable path instead of installing Chromium. The browser tests use temporary profiles with the network disabled. `npm --prefix tools run test:memory` runs just the scheduling and content tests.

## Editing the study flow

- `practice-questions/recall.json` has three cards per lesson. Keep their order stable: existing saves use `lesson:0`, `lesson:1` and `lesson:2`. Match alternate prompts by index in `practice-questions/transfer/0.json` through `5.json`.
- Each comparison has two clues, accepted labels for each, and a reason the answers differ. The first label is the displayed answer. Matching ignores punctuation, spaces and letter case. Add synonyms explicitly.
- `src/study/memory.ts` handles scheduling and matched comparisons. Each item keeps its first attempt, the latest 31 attempts and its first qualifying correct time. The app compares only the same items, with at most one delayed result per item.
- `src/study/review.ts` maintains the current queue and records typed answers before revealing feedback. `src/study/model.ts` loads the existing `sy0801.study.v1` data, including previous card and glossary due dates.

See [UI source notices](NOTICES.md) for the component licenses.
