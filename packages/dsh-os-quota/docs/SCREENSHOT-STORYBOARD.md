# dsh-os-quota Screenshot Storyboard

1. **Budget Admission (`quota_admit` & `quota_status`)**: Projecting token/job/disk spend per scope (`ok` / `soft` / `hard`).
2. **Pre-Execute Enforcement (`quota_enforce_status`)**: Showing opt-in `tools/pre-execute` gate blocking over-budget tool calls.
3. **Auto-Metering & Context Pressure (`quota_meter_status` & `quota_pressure_status`)**: Tracking deduplicated session token usage and context-pressure thresholds.
