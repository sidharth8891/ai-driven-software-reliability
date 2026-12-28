---
name: defect-reporting
description: Draft an evidence-backed defect report for a reproducible Playwright assertion mismatch, with expected and actual behavior and test IDs.
---

# Draft a defect for human review

Check the business rule independently and confirm the test reached the assertion. Separate observed behavior from suspected cause. Use one draft per distinct failure signature.

Provide a concise title, environment, preconditions, minimal reproduction steps, expected result, observed result, test IDs and sanitized evidence. Identify missing evidence and any rerun needed. Never fabricate a trace, delivery receipt, issue ID or customer impact.

For the [lab](../../../examples/playwright-triage/), a failed `checkout.totalCents` assertion with different nonnegative integer values warrants `draft-defect` for `checkout-qa`. Group by field, expected and actual amounts. If inputs are missing or contradictory, use `manual-review` with `qa-reviewer`.

An example title is “Checkout returns $100.00 when the expected total is $80.00.” Keep values in cents in the evidence and format dollars only for readers. Keep the draft local until a reviewer approves filing.
