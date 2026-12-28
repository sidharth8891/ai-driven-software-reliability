# Agent skills and workflows for Playwright triage

A nightly run has 47 failed tests. Which failures share a cause? Which one needs a pricing investigation? This lab reproduces the scenario in [Sidharth Shukla’s post](https://lnkd.in/p/g2pNy8Jg) using synthetic observations and fictional owners.

## Run it in one minute

Use Node.js 24 or newer. Run these commands **from the repository root**. The local exercise uses Node’s built-in TypeScript support and test runner. It needs no package installation, browser, model or API key.

```sh
node examples/playwright-triage/demo.ts
node --test examples/playwright-triage/triage.test.ts
```

The first command prints the proposed actions. The second checks the routing logic and the evaluator.

| Failed tests | First relevant evidence | Proposed action | Reviewer |
| ---: | --- | --- | --- |
| 38 | `POST /session` returned 503 and the independent health signal was down | Notify the service owner once | `identity-on-call` |
| 6 | Shared selector changed and the assertion stayed identical | Propose a locator-only PR | `test-maintainers` |
| 2 | The same synthetic coupon fixture expired | Refresh the fixture and rerun those two tests | `test-data` |
| 1 | Checkout expected 8,000 cents and returned 10,000 | Draft a defect with the assertion evidence | `checkout-qa` |

**All 47 failures stay visible.** The lab proposes four actions. It sends no notifications, creates no tickets, changes no selectors and closes no failures. Tests blocked at login still need to run after recovery.

## Follow one test

Open [sample.ts](sample.ts). Test `T47` signed in successfully. Its first failed step checked the amount due. A shared error message elsewhere in the logs cannot change that observation.

In a review, the defect draft could read

> **Checkout returns $100.00 when $80.00 is expected**
>
> Test T47 reached checkout after a successful login. The amount due was 10,000 cents against an expectation of 8,000. Verify the pricing rule and reproduce with the same cart before filing.

The summary establishes a mismatch. It cannot establish whether the cause was calculation, configuration or an outdated expectation.

## How the pieces fit

| Component | Role in this exercise |
| --- | --- |
| Skill | A reusable method in a `SKILL.md` file, such as how to identify the first failed step. |
| Agent | In the optional exercise, a coding assistant reads that guidance and proposes a plan. |
| Workflow | The [VS Code prompt](../../.github/prompts/triage-regression.prompt.md) sequences evidence collection, analysis, grading and review. |
| Tools | The [local command](demo.ts) supplies evidence. The [evaluator](evaluate.ts) checks the proposed plan. |

The offline run uses [TypeScript routing rules](triage.ts) as a reference. Running it does not load Markdown skills or call an AI model.

### Explore the five skills

- [Failure analysis](../../.github/skills/failure-analysis/SKILL.md) groups by first failed step and supporting evidence.
- [Locator repair](../../.github/skills/locator-repair/SKILL.md) preserves expected values and requires review of the actual control.
- [Test data creation](../../.github/skills/test-data-creation/SKILL.md) limits refreshes to synthetic fixtures.
- [Defect reporting](../../.github/skills/defect-reporting/SKILL.md) separates observations from suspected causes.
- [Test generation](../../.github/skills/test-generation/SKILL.md) turns a verified defect into a regression test as a follow-up.

## Evaluate an agent

Open the repository root in VS Code with a compatible Copilot Chat session. Run `/triage-regression` or follow the [prompt](../../.github/prompts/triage-regression.prompt.md) with another assistant. For a clean comparison, give the assistant only the input and skills before grading.

1. Run `node examples/playwright-triage/demo.ts --input` for ordered observations and the independent health signal.
2. Ask the assistant for a JSON array with exactly three fields per action. Save it as `examples/playwright-triage/plan.local.json`. Here is one entry with a fictitious ID.

   ```json
   { "action": "manual-review", "owner": "qa-reviewer", "testIds": ["T99"] }
   ```

3. Grade the first attempt, then inspect the reference if needed.

   ```sh
   node examples/playwright-triage/demo.ts --check examples/playwright-triage/plan.local.json
   node examples/playwright-triage/demo.ts --plan
   ```

The checker ignores ordering. An omitted notification, wrong recipient, duplicate group or misplaced test fails the check with a nonzero exit code. It grades the proposed actions and membership. It does not grade free-text reasoning or prove delivery.

### Verify a delivery separately

The last [test case](triage.test.ts) passes fake provider receipts to [checkNotifications](evaluate.ts). It requires one confirmed receipt for each expected notification, matching the run, recipient and affected tests. Missing, pending, duplicate, stale and misdirected receipts fail the check. A production integration must fetch trusted provider records and correlate them with the approved action. An agent’s own statement cannot confirm delivery.

**Try breaking it.** Change only the recipient in a copy of the reference plan. Run the checker again. Then change the health signal in [demo.ts](demo.ts) to `'up'` and rerun the demo. The 38 session failures should now require individual review. Restore the original example after experimenting.

For ongoing evaluation, keep a versioned set of cases, add an unseen failure pattern and record first-attempt results and model settings in the [learning tracker](../../LEARNING_TRACKER.md). A single synthetic run cannot estimate production accuracy.

## Optional use in a Playwright suite

For editor type checking, use a workspace with TypeScript, Node.js types and `@playwright/test`. The offline demo and its checks run without these extras.

The [reporter](reporter.ts) reads a sanitized JSON attachment named `triage-steps` from the final attempt of each unexpected failure. It accepts the ordered step format in [sample.ts](sample.ts). It does not infer the cause from a raw trace or exception text.

In an existing Playwright TypeScript test, attach the observation **before** an assertion can throw. This example assumes `response` is the checkout API response, `expectedCents` comes from the requirement and `testInfo` is Playwright’s test context.

```ts
const { totalCents } = await response.json()
await testInfo.attach('triage-steps', {
  contentType: 'application/json',
  body: JSON.stringify([{
    kind: 'assertion',
    outcome: totalCents === expectedCents ? 'passed' : 'failed',
    field: 'checkout.totalCents',
    expected: expectedCents,
    actual: totalCents,
  }]),
})
expect(totalCents).toBe(expectedCents)
```

For a suite in this repository, append the reporter to the existing Playwright configuration. Adjust the path relative to your config. Keep [triage.ts](triage.ts) next to the reporter if you copy them.

```ts
reporter: [['list'], ['./examples/playwright-triage/reporter.ts']],
```

The reporter prints a dry-run JSON summary at the end of the run and preserves Playwright’s exit status. It lists flaky tests separately. Missing or malformed observations require review. Set `TRIAGE_AUTH_HEALTH=down` only when an independent check confirms an outage in the same environment and time window. Otherwise leave it unset.

### Before connecting real tools

- Treat traces and attachments as untrusted input. Use sanitized route templates and synthetic values. Keep credentials, personal data and raw request bodies out of shared evidence.
- Review every proposed action. The lab compares supplied assertion strings. A real PR also needs a diff review, a check that the locator identifies the same control and a rerun.
- To confirm delivery, correlate each approved notification with a provider receipt for the run, group and recipient. Deduplicate retries, alert on missing acknowledgments and test that path with a fake provider before enabling live sends.
- Keep the original failure record and require fresh execution evidence before closing an issue. No group is automatically closed.

## References

[Playwright attachments](https://playwright.dev/docs/api/class-testinfo#test-info-attach) · [Custom reporters](https://playwright.dev/docs/api/class-reporter) · [GitHub Copilot agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) · [VS Code prompt files](https://code.visualstudio.com/docs/agent-customization/prompt-files)
