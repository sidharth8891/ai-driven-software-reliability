---
name: test-generation
description: Turn a requirement or a verified defect into a focused Playwright TypeScript regression test with independent expected values and meaningful assertions.
---

# Design a regression test

Start from the requirement, test environment and known failure. Ask for missing business rules that affect the expected result.

1. Specify the setup, user action and observable outcome. Reuse existing fixtures and page objects when available. Keep data synthetic and isolated.
2. Derive the expected value from the requirement. Never copy it from the system response. For a $100 cart with a 20% coupon and no other charges, expect 8000 cents.
3. Draft the smallest Playwright TypeScript test that checks that outcome. For an API test, verify the response status and the amount due. For UI tests, use stable locators and web-first assertions.
4. Describe how to run the test on a known good version and a version containing the defect. Identify the exact assertion that should fail. A timeout is inconclusive.
5. Return the proposed test, assumptions and evidence still needed. Report only runs you actually performed.

Use this skill after reviewing a pricing defect in the [triage exercise](../../../examples/playwright-triage/). Keep the test in the review response unless implementation is requested.
