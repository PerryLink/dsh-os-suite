# dsh-os-suite — Marketplace Copy (English)

## One-Line Summary

Six lightweight governance plugins supplying the missing nervous system for DeepSeek Harness (DSH): causal tracing, workspace leases, advisory quotas, eval gates, a capability catalog, and a local service registry.

## Key Capabilities

- **6 packages, 26 tools**: Covers `dsh-os-trace`, `dsh-os-lease`, `dsh-os-quota`, `dsh-os-eval`, `dsh-os-catalog`, and `dsh-os-registry`, each registered via `defineTool` with explicit `parameters` and `output` schemas.
- **Offline-testable core**: Every package keeps `src/core.js` free of `@deepseek-ai/*` imports, network calls, and implicit file writes; 288 unit tests plus 5 real host-service integration tests verify behavior locally.
- **Explicit boundaries**: SHA-256 hash-chained evidence bundles with optional HMAC signing, plan-first workspace transactions with rollback journals, and opt-in quota enforcement, with every limitation documented per package.

## Ideal Use Cases

- Coordinating multi-agent edits across shared workspaces while keeping tamper-evident causal audit trails.
- Running deterministic regression gates against recorded or live DSH sessions in local workflows or CI.
- Discovering tools, plugins, and MCP capabilities by intent and tracking local dev server ports.

## Release & Compliance Notes

- Independent community project under Apache-2.0; not affiliated with, sponsored by, or endorsed by DeepSeek.
- Latest published npm version is `0.2.7`; current repository version is `0.2.8` (pending npm publish).
