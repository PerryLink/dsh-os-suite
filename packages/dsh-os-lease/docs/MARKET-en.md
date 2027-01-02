# dsh-os-lease — Marketplace Copy (English)

## One-Line Summary

Workspace path leases, pluggable locks, and multi-file transaction plans for parallel DeepSeek Harness (DSH) agents—dry-run by default with opt-in atomic writes and journal rollback.

## Key Capabilities

- **Four tools**: `workspace_lease`, `workspace_apply`, `workspace_rollback`, and `workspace_status`.
- **Plan-first with opt-in apply**: Dry-run by default; opt in with `apply: true` and `root` (plus `verifyBefore`, `lockProvider`, `lockTtlMs`, `lockOwner`) for per-file atomic writes and rollback journals.
- **Cross-host locking guide**: Includes `docs/cross-host-locks.md` detailing shared-FS lock prerequisites and fencing semantics.

## Boundaries

- Per-file atomic (not multi-file crash-atomic); refuses symlinks; leases live in memory while journals and locks live under `<root>/.dsh-os-lease/`.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.7`; current repository version is `0.2.8` (pending npm publish).
