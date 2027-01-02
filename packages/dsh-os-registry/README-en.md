# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community project. Not affiliated with, sponsored by, or endorsed by DeepSeek.** Apache-2.0. No SLA, no warranty.
> Latest published npm version: `0.2.7`. Current repository version: `0.2.8` (pending npm publish).

Local service and port registry for dev servers started by DSH agents: allocate ports, register TTL leases, and automatically reclaim expired entries.

## Why

When agents launch multiple dev servers to verify changes, port collisions and forgotten background servers are common. `dsh-os-registry` turns port ownership and lease expiry into a queryable local registry: call `service_register` before starting a server, release it with `service_stop`, and rely on TTL expiration if a session crashes. It tracks registrations only—it never spawns processes or proxies traffic.

## Install

Requires Node.js `^24.22.3 || >=26.13.1` and DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0` (pure ESM + JSDoc, no build step).

Install the published release (`0.2.7`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-registry
```

Or install locally from this repository checkout (current repo version `0.2.8`, pending npm publish):

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## Three Tools

- `service_register`: Reserves a requested port or allocates the lowest free port in the default `4100-4199` pool with `name`, `owner`, `ttlMs` (default `1800000`), and optional `pid`.
- `service_list`: Lists active registered services with optional filters (`name`, `owner`, `health`), reclaiming expired entries first.
- `service_stop`: Releases a registered service lease by `id` or `port`.

## Permissions and Data

- Pure in-memory registry (`src/core.js` has no `@deepseek-ai/*` imports); no OS process control, no network traffic, no disk writes, and no secrets.
- Restarting DSH clears all in-memory leases.

## Limitations

- Advisory registry only: does not bind sockets, probe ports on the OS, or terminate running dev servers.
- Single-process memory store; two separate DSH processes do not share port reservations.
- TTL expiration is clock-based with no heartbeat.

## Naming Check

Verified on npm (`E404`) and GitHub (`total_count: 0`) prior to initial publication.

## License

Apache-2.0. See [LICENSE](./LICENSE). Community project, not an official DeepSeek product.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
