// Optional adapter for a Playwright project. Never opens attachment paths or parses trace ZIPs.
import type { FullConfig, Reporter, Suite, TestResult } from '@playwright/test/reporter'
import { triage } from './triage.ts'
import type { Failure } from './triage.ts'

function readSteps(result: TestResult): unknown[] {
  const records = result.attachments.filter(item => item.name === 'triage-steps')
  if (records.length !== 1 || !records[0].body || records[0].contentType !== 'application/json') return []
  try {
    const steps: unknown = JSON.parse(records[0].body.toString('utf8'))
    return Array.isArray(steps) ? steps : []
  } catch {
    return []
  }
}

export default class TriageReporter implements Reporter {
  private suite?: Suite
  private runnerErrors = 0

  onBegin(_config: FullConfig, suite: Suite) {
    this.suite = suite
  }

  onError() {
    this.runnerErrors++
  }

  onEnd() {
    const failures: Failure[] = []
    const flaky: string[] = []
    for (const test of this.suite?.allTests() ?? []) {
      if (test.outcome() === 'flaky') flaky.push(test.id)
      if (test.outcome() !== 'unexpected') continue
      const last = test.results.at(-1)
      const steps = test.expectedStatus === 'passed' && last?.status === 'failed' ? readSteps(last) : []
      failures.push({ id: test.id, steps })
    }

    // The CI job must supply an independent health observation for the same environment and run.
    const health = process.env.TRIAGE_AUTH_HEALTH === 'down' ? 'down' : 'unknown'
    console.log(JSON.stringify({
      dryRun: true, runnerErrors: this.runnerErrors, flaky, groups: triage(failures, health),
    }, null, 2))
  }

  printsToStdio() { return true }
}
