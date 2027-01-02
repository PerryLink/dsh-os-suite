# dsh-os-suite Screenshot Storyboard

## 1. Suite Hero Overview
- Asset: `docs/assets/dsh-os-suite-hero-zh-light.webp` / `dsh-os-suite-hero-en-light.webp` (plus dark variants).
- Focus: 637-span real fixture verified into a single SHA-256 chain (637 checks, 0 broken spans) and `trace_why` root-cause path (36 edges, 37 spans).

## 2. Architecture Flow
- Asset: `docs/assets/dsh-os-suite-flow-v5-light.svg` / `dsh-os-suite-flow-v5-dark.svg`.
- Focus: 6 packages → 26 `defineTool` tools → unified read-only governance layer (`trace_*`, `workspace_*`, `quota_*`, `eval_*`, `capability_*`, `service_*`).

## 3. Terminal Verification Demo
- Asset: `docs/assets/dsh-os-suite-demo.gif`.
- Focus: `npm test` (288/288 pass), `npm run test:integration` (5/5 pass), `npm run check:docs`, and `npm run check:readmes`.
