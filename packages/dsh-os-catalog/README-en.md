# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community project. Not affiliated with, sponsored by, or endorsed by DeepSeek.** Apache-2.0. No SLA, no warranty.
> Latest published npm version: `0.2.7`. Current repository version: `0.2.8` (pending npm publish).

`dsh-os-catalog` is a DSH plugin providing an intent-based local capability catalog. When an agent asks "what can do X?", the catalog returns ranked tools, plugins, MCP servers, skills, or commands together with permissions, cost, health status, and match reasons.

## Why

Once a profile loads dozens of plugins, the bottleneck is no longer missing tools but knowing which capability matches an intent. `dsh-os-catalog` indexes compact manifests (`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`) so agents can search by intent and run preflight checks before invoking a tool. It does not replace tool schemas or execute tools.

## Install

Install the published release (`0.2.7`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

Or install from this repository checkout (current repo version `0.2.8`, pending npm publish):

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

Requires Node `^24.22.3 || >=26.13.1` and DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`. Populate entries via `capability_register` at runtime or preload via `capabilities` in `cordis.patch.yml`.

## Three Tools

- `capability_search`: Searches registered manifests by intent query, optional kind/input/output filters, and returns ranked hits with reasons.
- `capability_preflight`: Checks whether a capability exists, is healthy, and satisfies caller-granted permissions before execution.
- `capability_register`: Registers or updates a capability manifest in memory at runtime.

## Permissions and Data

- Pure in-memory store (`src/core.js` has no `@deepseek-ai/*` imports); no network calls, no disk writes, and no secret access.
- Restarting DSH clears runtime-registered entries; `capabilities` in plugin config are re-loaded on startup.

## Limitations

- Deterministic keyword/intent scoring rather than embedding-based semantic search.
- Advisory preflight only; does not enforce runtime tool policy or execute capabilities.
- Single-process in-memory catalog with no persistence.

## Naming Check

Checked before initial release (`npm view dsh-os-catalog version` and GitHub repo search); re-verify before publishing new scopes.

## License

Apache-2.0. See [LICENSE](./LICENSE).

## Community Project

Independent community project, not affiliated with, sponsored by, or endorsed by DeepSeek. Provided as-is with no SLA or warranty.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
