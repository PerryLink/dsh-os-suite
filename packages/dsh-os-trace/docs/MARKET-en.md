# dsh-os-trace — Marketplace Copy (English)

## One-Line Summary

Causal audit graphs, SHA-256 tamper-evident evidence bundles, field redaction, HMAC-SHA256 signing, and offline OTLP/JSON + W3C `traceparent` interoperability for DeepSeek Harness (DSH) agent runs.

## Key Capabilities

- **Five tools**: `trace_query`, `trace_why`, `trace_export`, `trace_verify`, and `trace_live_status`.
- **Live ingest & seed inputs**: Configured via `ingest`, `dataFile`, `spans`, and `secret` (or `TESTATUM_KEY`).
- **Offline CLI & subpaths**: Ships `dsh-os-trace` CLI plus `./otlp` and `./w3c` subpaths for offline conversion.

## Boundaries

- In-memory store; plugin tools never write files or connect to the network or OTel collectors; HMAC is a shared-secret MAC, not a transparency log.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.6`; current repository version is `0.2.7` (pending npm publish).
