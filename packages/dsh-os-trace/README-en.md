# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community project. Not affiliated with, sponsored by, or endorsed by DeepSeek.** Apache-2.0. No SLA, no warranty.
> Latest published npm version: `0.2.6`. Current repository version: `0.2.7` (pending npm publish).

Causal audit and tamper-evident evidence bundles for DSH agent runs: link spans into parent-child causal chains, seal completed spans in a SHA-256 hash chain, and export, redact, sign, and verify bundles.

## Why

Flat session logs record what happened, but do not expose cross-tool/subagent/job causal graphs or tamper-evident exports. `dsh-os-trace` adds an explainable, verifiable layer on top of DSH events without replacing DSH logs or requiring an OTel collector.

## Install

Requires Node.js `^24.22.3 || >=26.13.1` and DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`.

Install the published release (`0.2.6`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-trace
```

Or install locally from this repository checkout (`0.2.7`, pending npm publish):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

Plugin config supports `ingest` (default `true`), `dataFile` (JSONL seed path), `spans` (in-memory seed array), and `secret` (HMAC key; falls back to `TESTATUM_KEY`).

## Five Tools

- `trace_query`: Queries spans by session, kind, status, agentPath, or time range.
- `trace_why`: Walks `parentId` links to explain the causal ancestry of a target span.
- `trace_export`: Exports a hash-chained v1 bundle with optional `redact` field list and `sign: true` HMAC-SHA256 signature.
- `trace_verify`: Verifies chain integrity (and optional signature), reporting the first broken span if tampered.
- `trace_live_status`: Reports live collector status, ingested span count, and currently running spans.

## OTLP/JSON and W3C `traceparent` Interop (Offline)

Exposes `./otlp` (`toOtlp` / `fromOtlp`), `./w3c` (`traceparent` encode/decode), and the `dsh-os-trace` CLI for offline conversion between v1 bundles, OTLP/JSON, and `traceparent` lines. Does not implement OTLP/gRPC, protobuf, OTel collectors, or full W3C `tracestate` propagation.

## Evidence Format

Each completed span computes `hash = sha256(prevHash + canonicalJson(spanWithoutHash))` starting from 64-zero `GENESIS_PREV_HASH` in ingest order. With `sign: true`, `signature` holds `{ alg: "hmac-sha256", sig }` over canonical JSON excluding `signature`.

## Permissions and Data

- Read-only event subscription (`ingest`) plus optional startup read of `dataFile` or `spans`.
- Plugin tools never write files, make network requests, or spawn subprocesses; offline CLI writes only when `--out` is passed.
- `secret` / `TESTATUM_KEY` is never logged or written into exported bundles.

## Limitations

- Offline OTLP/JSON and `traceparent` string interop only; no OTel runtime or automatic export.
- Best-effort live ingestion; running spans enter the hash chain only after completion.
- Shared-secret HMAC is not a public transparency log; single-process in-memory store with no retention cap.

## Naming Check

Verified on npm (`E404`) and GitHub (`total_count: 0`) prior to initial publication.

## Development

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## License

Apache-2.0. See [LICENSE](./LICENSE). Community project, not affiliated with DeepSeek.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
