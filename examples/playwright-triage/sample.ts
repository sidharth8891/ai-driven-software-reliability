import type { Failure } from './triage.ts'

// Synthetic observations from one run. IDs carry no classification information.
const login = { kind: 'request', method: 'POST', path: '/session' }
const signedIn = { ...login, outcome: 'passed', status: 200 }
const assertion = 'expect(total).toHaveText("$80.00")'

export function sample(): Failure[] {
  const failures: Failure[] = []
  function add(count: number, ...steps: unknown[]) {
    for (let i = 0; i < count; i++) {
      const id = 'T' + String(failures.length + 1).padStart(2, '0')
      failures.push({ id, steps: structuredClone(steps) })
    }
  }

  add(38, { ...login, outcome: 'failed', status: 503 })
  add(6, signedIn, {
    kind: 'locator', outcome: 'failed', selector: '#buy', replacement: '[data-testid="place-order"]',
    before: assertion, after: assertion,
  })
  add(2, signedIn, {
    kind: 'fixture', outcome: 'failed', fixture: 'cart-coupon', reason: 'expired', synthetic: true,
  })
  add(1, signedIn, {
    kind: 'assertion', outcome: 'failed', field: 'checkout.totalCents', expected: 8000, actual: 10000,
  })
  return failures
}
