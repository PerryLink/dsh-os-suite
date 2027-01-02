# dsh-os-lease Screenshot Storyboard

1. **Lease Acquisition (`workspace_lease`)**: Acquiring segment-boundary path leases with TTL to prevent overlapping edits by parallel agents.
2. **Dry-Run & Opt-In Apply (`workspace_apply`)**: Inspecting a sorted multi-file write plan first, then applying atomically with a rollback journal.
3. **Recovery (`workspace_rollback` & `workspace_status`)**: Restoring backed-up pre-images and checking active leases/patchsets.
