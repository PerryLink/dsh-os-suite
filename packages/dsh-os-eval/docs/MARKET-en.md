# dsh-os-eval — Marketplace Copy (English)

## One-Line Summary

Regression evaluation gates for DeepSeek Harness (DSH) agents: declarative cases, recorded and live session grading, p50 baseline comparison, and single `PASS`/`WARN`/`FAIL` CI verdicts.

## Key Capabilities

- **Four tools**: `eval_run`, `eval_watch`, `eval_gate`, and `eval_report`, plus `./session`, `./live`, and `./watch` programmatic subpaths.
- **Deterministic scoring & baselines**: Configure `cases` and `baselines` to enforce `contains`, `equals`, `maxSteps`, and `maxTokens`, surfacing >20% token regressions as `WARN`.
- **Exact reads & opt-in watching**: Grades explicit JSONL exports, `ctx.sessionQuery.readSession`, or explicit `eval_watch` subscriptions without calling models.

## Boundaries

- In-memory gate only; no model calls, no outbound network requests, synchronous runners only, no persistence.
- Independent community project under Apache-2.0, not affiliated with DeepSeek. Latest npm release is `0.2.7`; current repository version is `0.2.8` (pending npm publish).
