# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Advisory token, job and disk budgets with admission decisions, opt-in pre-execute enforcement, automatic session metering, and a context-pressure gate for DSH agents.**

> Community project. **Not affiliated with, endorsed by, or maintained by DeepSeek.** Provided as-is, with no SLA. Licensed under Apache-2.0.

- Status: **Current repository version `0.2.8` (pending npm publish); latest published npm version is `0.2.7`**.
- Runtime: pure ESM JavaScript, Node `^24.22.3 || >=26.13.1`, no build step, zero `@deepseek-ai/*` imports in `src/core.js`, `src/enforce.js`, `src/meter.js`, or `src/pressure.js`.

## Why

`@deepseek-ai/dsh-token-meter` measures token usage without making admission decisions, and background jobs/disk lack a budget primitive. `dsh-os-quota` provides per-scope ledgers, `ok`/`soft`/`hard` admission checks, honest overage accounting (`overBy`), and opt-in host hooks.

## Install

Install the published release (`0.2.7`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-quota
```

Or install from this repository checkout (current repo version `0.2.8`, pending npm publish):

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

Requires DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Supported config keys: `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, `killJobs`.

## Tools

Registers seven tools via `defineTool`:

- `quota_status`: Inspects per-scope usage, limits, window start, and overage.
- `quota_set`: Updates `limits`, `softRatio`, and `windowMs` for a scope.
- `quota_admit`: Projects spend without booking (`ok`, `soft`, or `hard`).
- `quota_consume`: Books actual spend and surfaces any `overBy`.
- `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status`: Report status for opt-in enforcement, auto-metering, and context-pressure gating.

## Enforcement (opt-in)

With `enforce: true` (and optional `scopeOf`), hooks `tools/pre-execute` to deny hard tool calls, mark soft calls as degraded, and book reported usage. Off by default.

## Automatic session metering (opt-in)

With `autoMeter: true`, books provider-reported token usage from `assistant/message` and `assistant/attempt` session events, deduplicated by `sessionId + turn + step + type`.

## Context-pressure gate (opt-in)

With `pressureLimit`, checks `ctx.tokenMeter.contextPressure(session).pressureTokens` before tool calls and denies over-threshold calls. `killJobs: true` additionally asks `ctx.jobs` to stop running session jobs; never interrupts an LLM request.

## Permissions and data

- Pure in-memory ledgers; no network calls, no disk writes, no secrets. Subscribes to host events or reads `ctx.tokenMeter`/`ctx.jobs` only when the corresponding opt-in option is enabled.

## Limitations (MVP)

- Advisory by default; even with `enforce: true`, this is a tool-call budget gate, not a sandbox or authorization boundary.
- Cannot intercept LLM requests directly; single-process in-memory state resets on restart.

## Naming verification (2026-11-14)

Verified free on npm (E404) and GitHub prior to initial release.

## Development

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## License

Apache-2.0 (see [LICENSE](./LICENSE)). Community project, not an official DeepSeek product.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
