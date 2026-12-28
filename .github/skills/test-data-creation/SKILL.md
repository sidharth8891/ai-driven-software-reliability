---
name: test-data-creation
description: Design isolated synthetic test fixtures and plan a bounded rerun when an expired fixture blocks a Playwright test.
---

# Prepare a test data plan

1. Identify the required fixture, validity window, isolation rules and cleanup. Confirm that this is synthetic data in an approved test environment.
2. Distinguish expired setup data from a test deliberately exercising expiry. Preserve intended negative cases.
3. Propose a fresh fixture with a unique test namespace and a controlled clock or explicit expiry. Never reuse personal data, credentials or production accounts.
4. List the affected tests for one targeted rerun. Keep the original result and any rerun result separate. Escalate a persistent failure.

For the [lab](../../../examples/playwright-triage/), group a named fixture only when `synthetic` is true and the failure reason is `expired`. Propose `refresh-and-rerun` to `test-data`. For unknown provenance use `manual-review` with `qa-reviewer`.

Return the plan and cleanup steps. The lab never writes to a data store or reruns an external suite.
