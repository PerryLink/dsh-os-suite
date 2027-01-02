<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite: six governance plugins for DSH — a real 637-span fixture verifies into one SHA-256 chain with 637 checks and no bad span, and trace_why explains the recorded error turn with 36 edges and 37 spans">
</picture>

# dsh-os-suite

**Six governance plugins for the layers [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) does not ship: causal trace, workspace leases, advisory quotas, eval gates, a capability catalog and a service registry.**

*Who is running, what they consume, why something happened, how to resume after a crash, what can do X, and whether a change made things worse — 26 tools across six `defineTool` packages, offline core logic, 5 host-service integration tests, release `0.2.8`.*

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.4` (2027-01-02).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![CI](https://github.com/PerryLink/dsh-os-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-os-suite/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

</div>

> **Community project. Not affiliated with, sponsored by, or endorsed by DeepSeek.**
> Apache-2.0. No SLA, no warranty. Early MVP; npm latest is `0.2.7` (2026-12-29), current release `0.2.8` (2027-01-02).

DSH already has the organs of an agent OS — sessions, tools, agent loop, sandbox, approvals, jobs, teams, worktrees, MCP. What it lacks is the **nervous system**: who is running, what they consume, why something happened, how to resume after a crash, what can do X, and whether a change made things worse. These six packages target that layer, not another UI skin or file search.

---

## Packages

| Package | Gap | Tools |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | Causal audit & tamper-evident evidence bundles | `trace_query`, `trace_why`, `trace_export`, `trace_verify` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | Workspace lease intents & multi-file transaction plans | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | Advisory token/job/disk budgets & admission decisions | `quota_status`, `quota_set`, `quota_admit`, `quota_consume` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | Regression eval gates: cases, baselines, CI verdicts | `eval_run`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | Intent-based capability catalog for tools/plugins/MCP | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | Local service & port registry for dev servers | `service_register`, `service_list`, `service_stop` |


<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite structure: six packages register 26 tools through defineTool, DSH events become spans in a SHA-256 chain, and quota, lease, eval, catalog and registry decisions sit on the same read-only path">
</picture>

*Structure: six packages → 26 tools → one read-only layer; `trace_*` records the causal chain, `workspace_*` plans and applies multi-file changes, `quota_*` decides admission, `eval_*` gates against baselines, `capability_*` answers what can do X and `service_*` tracks local ports. The token labels inside the diagram are the real tool and package names, so the same picture serves all five languages.*

## Status (2027-01-02)

- **288/288 tests pass** (`npm test`; six packages).
- **Branch protection**: `main` requires a PR, the CI/CodeQL checks, and an up-to-date branch; force pushes and deletion are blocked.
- **Release provenance**: published GitHub releases carry a `.intoto.jsonl` asset generated from npm attestations (manually for `v0.2.4`+, automatically for future releases via `.github/workflows/release-provenance.yml`).
- **Release auth**: npm Trusted Publishing (OIDC), verified by the `v0.2.7` release; the legacy `NPM_TOKEN` secret has been removed. Steps/history: [`docs/trusted-publishing.md`](docs/trusted-publishing.md).
- **Host-service integration**: five tests mount the real DSH `0.3.0-rc.4` service packages (Cordis 4.2.1 Context, ToolRuntime, NativeToolRegistry, SessionData, SessionStore, SessionProjectionRegistry, SQLite SessionQuery engine, TokenMeter) and verify quota denial, trace spans, eval live reads, and token-meter pressure; run `npm run test:integration`.
- **Coverage gate**: lines 85% / functions 80% / branches 70% (`npm run test:coverage`).
- **26 tools** register through `defineTool`; all six entries import and `apply()` under a fake Cordis context.
- **Names verified**: `npm view <name>` → E404; GitHub exact-name search → 0 (2026-11-15). See [NAME-CHECK.md](NAME-CHECK.md).
- **Pre-release audit**: [AUDIT.md](AUDIT.md) (historical, 0.1.x); the three findings were fixed in 0.2.x.
- **Real install verified** in an isolated `DSH_HOME`: all six tarballs install via `dsh plugin --profile web add`, and `--dump-config` lists all six entries (last re-verified for `0.2.7`; the `0.2.8` profile smoke is pending).
- **Published**: npm latest is `0.2.7` (2026-12-29); the `0.2.8` compatibility release is prepared and pending publication (2027-01-02).

## Install

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## Quick start

![dsh-os-suite test run: the real `node --test --test-reporter=tap` output over six packages (288 tests, 288 pass, 0 fail, including the 637-span real-run fixture and trace_why), then the 5 host-service integration tests and `npm run check:docs`](docs/assets/dsh-os-suite-demo.gif)

*Animated: the real terminal output of the test commands in this checkout on 2026-11-21 — `node --test --test-reporter=tap` over the six packages (288 tests, the suite `npm test` runs), the integration tests (5) and `npm run check:docs`. The status section reflects the 2027-01-02 compatibility refresh.*


```sh
npm install
npm test

# inspect a package tarball without publishing
cd packages/dsh-os-trace && npm pack --dry-run
```

Each package ships `src/`, `cordis.patch.yml`, `README.md`, `DESIGN.md`, `LICENSE`, and declares `dsh.bundle.patch` + `engines.dsh`.

## Design rules

- Core logic (`src/core.js`) imports **no** `@deepseek-ai/*`; tests run offline.
- The plugin entry only registers tools and calls core.
- Every tool declares explicit `parameters` and `output` schemas.
- Descriptions describe what the MVP actually does; mocks and limits are stated in each README.
- No network or filesystem writes in core; no secrets.

## License

Apache-2.0. See each package's `LICENSE`.
