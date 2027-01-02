# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> Regression eval gates for DSH agents: case definitions, baseline comparison and CI verdicts.

**Repo version `0.2.7` (pending npm publish); latest published npm version `0.2.6` · pure ESM + JSDoc · Node `^24.22.3 || >=26.13.1` · Apache-2.0**

A community project. Not affiliated with DeepSeek. No SLA, no warranty.

## Why this exists

Agents and prompts change quickly, and silent token regressions or broken tool instructions often slip past manual checks. `dsh-os-eval` adds a minimal regression gate: declarative cases, replayable grading over recorded JSONL files or live `ctx.sessionQuery` snapshots, explicit p50 baselines (>20% regression raises `WARN`), and a single `PASS`/`WARN`/`FAIL` CI verdict.

## Install

Install the published release (`0.2.6`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-eval
```

Or install from this repository checkout (current repo version `0.2.7`, pending npm publish):

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

Requires DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Preload suites in plugin config via `cases` and `baselines`.

## Tools

Registers four tools via `defineTool`:

- `eval_run`: Runs cases against `sessionFile`, `liveSessionId`, an injected runner, or mock output, storing the latest run and compact trajectory summary.
- `eval_watch`: Explicitly attaches/detaches a single-session `session/event` watcher and reports counts/tool names only.
- `eval_gate`: Filters by `tags`, compares against `baselines`, and emits `PASS`, `WARN`, or `FAIL`.
- `eval_report`: Returns summary-only metrics without raw outputs or tool arguments.

## Recorded-session API

The `dsh-os-eval/session` subpath exports `evaluate`, `parseSessionJsonl`, `readSessionFile`, `replay`, and `trajectoryOf` for read-only offline JSONL replay and `callId`-paired trajectories.

## Live-session API

The `dsh-os-eval/live` subpath exports `attach`, `evaluateLive`, `readLiveSession`, and `snapshotToJsonl`, performing a single exact read through `ctx.sessionQuery.readSession(sessionId)` without subscribing to live events. Stable `EvalError` codes: `INVALID_SESSION_ID`, `SESSION_QUERY_UNAVAILABLE`, `SESSION_QUERY_READ_FAILED`, `INVALID_SESSION_SNAPSHOT`.

## Live watcher API

The `dsh-os-eval/watch` subpath exports `createWatcher({ ctx, sessionId })` returning `{ attach, detach, snapshot, trajectory }`. Subscribes to `ctx.on('session/event')` only after explicit `attach()`, keeps events in memory only, and never persists raw events.

## Scoring

Every check in `expect` must pass (`contains`, `equals`, `maxSteps`, `maxTokens`). Runner exceptions record as `FAIL` rather than crashing the gate.

## Permissions and data

- No model calls, outbound network requests, or shell execution. Explicit single-path `sessionFile`, single-id `liveSessionId`, and explicit `eval_watch` only.
- `eval_report` omits raw outputs and tool arguments; all state lives in memory only.

## Limitations (0.2.7)

- No `.jsonl.zstd`, directory traversal, ZIP archives, or live model re-execution.
- Synchronous runners only (`ASYNC_RUNNER_UNSUPPORTED` on Promise); one latest run per case; no persistence or UI dashboard.

## Naming check (2026-11-14)

Checked prior to initial implementation (`npm view dsh-os-eval version` → E404; GitHub repo search → `total_count: 0`).

## Development

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## License

Apache-2.0. See [LICENSE](./LICENSE). Independent community project, not an official DeepSeek product. No SLA, no warranty.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
