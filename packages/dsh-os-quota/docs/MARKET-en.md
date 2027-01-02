# dsh-os-quota — Marketplace Copy (English)

## One-Line Summary

Per-scope token, job, and disk budget governance for DeepSeek Harness (DSH) agents with admission decisions, opt-in pre-execute enforcement, automatic session metering, and a context-pressure gate.

## Key Capabilities

- **Seven tools**: `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, and `quota_pressure_status`.
- **Rich configuration**: Supports `limits`, `softRatio`, `windowMs`, `scopes`, `enforce`, `autoMeter`, `scopeOf`, `pressureLimit`, and `killJobs`.
- **Progressive opt-in**: Advisory by default; enable `enforce`, `autoMeter`, or `pressureLimit` to hook into `tools/pre-execute`, `session/event`, and `ctx.tokenMeter`.

## Boundaries

- Advisory by default; even with `enforce: true`, acts only as a tool-call budget gate and never interrupts an active LLM request or replaces sandboxing.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.7`; current repository version is `0.2.8` (pending npm publish).
