# dsh-os-catalog — Marketplace Copy (English)

## One-Line Summary

An intent-based local capability catalog for DeepSeek Harness (DSH) agents covering tools, plugins, MCP servers, skills, and commands, with preflight checks before invocation.

## Key Capabilities

- **`capability_search`**: Ranks registered capabilities by intent, inputs/outputs, and metadata with explicit match reasons.
- **`capability_preflight`**: Validates registration, health status, and required permissions prior to execution.
- **`capability_register`**: Registers manifests at runtime or preloads them via the `capabilities` config key.

## Boundaries

- Pure in-memory offline index; does not execute tools, access the network, or persist to disk.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.7`; current repository version is `0.2.8` (pending npm publish).
