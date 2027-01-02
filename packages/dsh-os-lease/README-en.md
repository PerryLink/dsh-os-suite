# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Community project. Not affiliated with, sponsored by, or endorsed by DeepSeek.**
> Apache-2.0. No SLA, no warranty. Early MVP; latest published npm version is `0.2.7`, current repository version is `0.2.8` (pending npm publish).

**Workspace lease intents, pluggable locks, and multi-file transaction plans for parallel DSH agents.**

`dsh-os-lease` lets several agents work in one workspace without silently overwriting each other. An agent reserves workspace-relative paths with a TTL lease, stages intended file bodies as a patchset, and commits or rolls back the patchset as one logical unit. The default is **dry-run**: commit returns a write plan and touches nothing. Opt in with `apply: true` plus an explicit `root`, and commit writes each file atomically and keeps a recoverable journal for rollback.

## Why: worktrees isolate, they do not coordinate

`git worktree` solves build isolation, not coordination in a shared workspace. When multiple agents must target one repository or workspace, worktrees cannot declare who is editing a path, cannot make multi-file intent atomic, and leave no expiring reservation on crash. Leases add segment-boundary exclusivity with TTL expiry; patchsets add two-phase planning and rollback journals.

## Install

Install the published release (`0.2.7`) from npm:

```sh
dsh plugin --profile <name> add dsh-os-lease
```

Or install from this repository checkout (current repo version `0.2.8`, pending npm publish):

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

Requirements: DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`, Node `^24.22.3 || >=26.13.1` (pure ESM + JSDoc, no build step).

Plugin config keys: `apply` (default `false`), `root`, `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`.

## Tools

Registers four tools and exposes `./apply` and `./lock` subpaths:

- `workspace_lease`: Acquires, renews, or releases segment-boundary path leases with TTL expiry.
- `workspace_apply`: Prepares and commits multi-file patchsets (dry-run plan by default; per-file atomic writes + rollback journal when `apply: true` and `root` are configured).
- `workspace_rollback`: Restores backed-up pre-images and removes newly created files from a journal idempotently.
- `workspace_status`: Inspects active leases, staged patchsets, and journal status without echoing file bodies.

## Permissions and data

- Default mode performs zero disk I/O. With `apply: true` and `root`, writes stay inside canonical `root` and `<root>/.dsh-os-lease/` (add to `.gitignore`), refusing symlinks on the target chain.
- Leases and patchsets live in memory; journals and locks survive on disk under `<root>/.dsh-os-lease/`.
- Built-in providers use no credentials, telemetry, or external storage; review any custom `lockProvider` as host dependency code.

## Limitations

- **Default is plan-only**: Commit writes nothing unless both `apply: true` and `root` are set in plugin config.
- **Cross-host locking is opt-in and not a strong distributed lock**: Default file locks target one host/FS (unsupported on FUSE/cloud-sync mounts). See [`docs/cross-host-locks.md`](docs/cross-host-locks.md).
- **Per-file atomic, not multi-file crash-atomic**: Each file uses temp-file + `fsync` + `rename`; crash-partial applies recover via `rollback(journal)`.
- **Symlinks refused, case-sensitive, literal relative paths only** (no `..`, absolute paths, globs, or rename semantics).
- **Journals accumulate** after rollback to stay idempotent; remove `rolledBack` journals manually to reclaim space.

## Naming verification

Checked on 2026-11-14 (`npm view dsh-os-lease version` → 404; GitHub repo search → `total_count: 0`). Re-check before publishing new names.

## Tests

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

63 offline tests cover leases, patchset planning, `FileLockProvider`/`MemoryLockProvider`, monotonic fencing tokens, atomic apply, symlink/path escape rejection, and idempotent rollback.

## License

[Apache-2.0](./LICENSE). Independent community project, not an official DeepSeek product. Provided as-is, with no SLA or support guarantee.

## DSH Compatibility

Compatible with DeepSeek Harness `0.4.0-rc.1` (`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`).
