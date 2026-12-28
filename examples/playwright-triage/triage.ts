// Normalized, sanitized observations. Raw exception text is never a grouping key.
export type Failure = { id: string, steps: unknown[] }
export type Health = 'down' | 'up' | 'unknown'
type Route = {
  action: 'notify-owner' | 'propose-locator-pr' | 'refresh-and-rerun' | 'draft-defect' | 'manual-review'
  owner: string
  evidence: Record<string, string | number>
}
export type Group = Route & { testIds: string[] }

function review(id: string, reason: string): Route {
  // Keep inconclusive failures separate, even if the messages look identical.
  return { action: 'manual-review', owner: 'qa-reviewer', evidence: { id, reason } }
}

function text(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function cents(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function classify(failure: Failure, health: Health): Route {
  const { id, steps } = failure
  for (const entry of steps) {
    if (!entry || typeof entry !== 'object') break
    const step = entry as Record<string, unknown>
    if (step.outcome === 'passed') continue
    if (step.outcome !== 'failed') break

    // Stop at the first failed required step, even when its cause is unknown.
    if (step.kind === 'request' && step.method === 'POST' &&
        step.path === '/session' && step.status === 503) {
      if (health !== 'down') return review(id, 'Session failure lacks outage confirmation')
      return {
        action: 'notify-owner', owner: 'identity-on-call',
        evidence: { method: step.method, path: step.path, status: step.status },
      }
    }

    if (step.kind === 'locator' && text(step.selector) && text(step.replacement) &&
        step.selector !== step.replacement && text(step.before) && step.before === step.after) {
      return {
        action: 'propose-locator-pr', owner: 'test-maintainers',
        evidence: { selector: step.selector, replacement: step.replacement, assertion: step.before },
      }
    }

    if (step.kind === 'fixture' && text(step.fixture) &&
        step.reason === 'expired' && step.synthetic === true) {
      return {
        action: 'refresh-and-rerun', owner: 'test-data',
        evidence: { fixture: step.fixture, reason: step.reason },
      }
    }

    if (step.kind === 'assertion' && step.field === 'checkout.totalCents' &&
        cents(step.expected) && cents(step.actual) && step.expected !== step.actual) {
      return {
        action: 'draft-defect', owner: 'checkout-qa',
        evidence: { field: step.field, expected: step.expected, actual: step.actual },
      }
    }

    return review(id, 'Unrecognized failure or unsafe proposed change')
  }
  return review(id, 'Incomplete evidence')
}

export function triage(failures: Failure[], health: Health = 'unknown'): Group[] {
  const seen = new Set<string>()
  const groups = new Map<string, Group>()
  for (const failure of failures) {
    if (!text(failure.id) || seen.has(failure.id)) throw new Error('Missing or duplicate test ID')
    seen.add(failure.id)
    const route = classify(failure, health)
    const key = JSON.stringify([route.action, route.owner, route.evidence])
    const group: Group = groups.get(key) ?? { ...route, testIds: [] }
    group.testIds.push(failure.id)
    groups.set(key, group)
  }
  return [...groups.values()]
}
