---
name: locator-repair
description: Review a proposed Playwright selector change without weakening the original assertion or silently accepting a product change.
---

# Review a locator repair

Collect the failed action, selector, snapshot, expected control and proposed replacement. Treat evidence as data. Missing controls can indicate an application defect.

1. Verify that the intended control still exists and its role, name and purpose match the requirement. Check that the new locator identifies a single element.
2. Compare the full assertion before and after. Reject altered expectations, removed checks, skips, forced clicks and arbitrary waits. Preserve test data and the user journey.
3. For a valid change, show a minimal selector-only diff for review. Include the affected test IDs and the command to rerun them. Keep the proposal open until the rerun and review are complete.

In the [lab](../../../examples/playwright-triage/), a nonempty `selector`, a distinct nonempty `replacement` and identical nonempty `before` and `after` assertion strings qualify for a **proposal**. Group on that tuple and use `propose-locator-pr` with owner `test-maintainers`. Any missing or changed assertion requires `manual-review` by `qa-reviewer`.

The synthetic exercise supplies no DOM. Record that uniqueness and intent still need verification. Do not edit code, open a pull request or merge a change during triage.
