# dsh-os-trace Screenshot Storyboard

1. **Causal Root-Cause Path (`trace_why`)**: Explaining an error span through its full parent chain (`36` edges, `37` spans).
2. **Tamper-Evident Export & Verify (`trace_export` + `trace_verify`)**: Exporting a SHA-256 hash-chained bundle with optional redaction and HMAC-SHA256 signature, then verifying zero broken spans.
3. **Offline OTLP/JSON & W3C `traceparent` CLI**: Converting bundles via `dsh-os-trace trace_export --format otlp`.
