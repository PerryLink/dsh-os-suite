# dsh-os-eval Screenshot Storyboard

1. **Case Execution (`eval_run`)**: Grading a recorded JSONL or live DSH session against `contains`, `maxSteps`, and `maxTokens` expectations.
2. **Baseline Gate (`eval_gate`)**: Returning a `PASS` / `WARN` / `FAIL` verdict with token regression delta against stored `baselines`.
3. **Summary Report (`eval_report` & `eval_watch`)**: Inspecting summary metrics without leaking raw tool outputs or prompts.
