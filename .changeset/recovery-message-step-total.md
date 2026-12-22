---
"@ai-hero/sandcastle": patch
---

When a sync-out fails to apply an isolated sandbox's changes to the host, the first line of the recovery message now says how many steps there are: `Patch application failed at step 2 of 3 (uncommitted changes).` It used to name only the failed step, as `Patch application failed at step 2 (uncommitted changes).` The total counts only the steps that had changes to apply, so the line reads `step 1 of 1` when only one step had changes.
