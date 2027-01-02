# dsh-os-registry — Marketplace Copy (English)

## One-Line Summary

A local service and port registry for dev servers started by DeepSeek Harness (DSH) agents, with TTL leases and automatic expiration.

## Key Capabilities

- **`service_register`**: Reserves a requested port or allocates the lowest free port from the default 4100–4199 pool with owner and TTL metadata.
- **`service_list`**: Lists active registered services filtered by name, owner, or health status.
- **`service_stop`**: Releases a registered service lease and frees its port cleanly.

## Boundaries

- Pure in-memory registry with TTL reclamation; does not spawn or terminate OS processes or proxy network traffic.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.6`; current repository version is `0.2.7` (pending npm publish).
