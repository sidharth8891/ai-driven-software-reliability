import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkNotifications, checkPlan, planFor } from './evaluate.ts'
import { sample } from './sample.ts'
import { triage } from './triage.ts'

const auth = { kind: 'request', outcome: 'failed', method: 'POST', path: '/session', status: 503 }
const price = { kind: 'assertion', outcome: 'failed', field: 'checkout.totalCents', expected: 8000, actual: 10000 }
const locator = { kind: 'locator', outcome: 'failed', selector: '#buy', replacement: '#confirm' }

test('the reference run accounts for every test once and sends one notification proposal to the right team', () => {
  const failures = sample()
  const groups = triage(failures, 'down')
  assert.deepEqual(groups.map(g => [g.testIds.length, g.action, g.owner]), [
    [38, 'notify-owner', 'identity-on-call'],
    [6, 'propose-locator-pr', 'test-maintainers'],
    [2, 'refresh-and-rerun', 'test-data'],
    [1, 'draft-defect', 'checkout-qa'],
  ])
  assert.deepEqual(groups.flatMap(g => g.testIds).sort(), failures.map(f => f.id).sort())
  assert.deepEqual(groups[3].testIds, ['T47'])
  assert.deepEqual(groups[3].evidence, { field: 'checkout.totalCents', expected: 8000, actual: 10000 })
})

test('order and noisy exception text cannot bury the first failed assertion', () => {
  const groups = triage([
    { id: 'one', steps: [{ ...price, message: '401' }, auth] },
    { id: 'two', steps: [{ ...auth, message: '401' }, price] },
    { id: 'three', steps: [{ ...auth, message: 'timeout' }] },
    { id: 'four', steps: [{ ...price, actual: 9000 }] },
  ], 'down')
  assert.deepEqual(groups.map(g => [g.action, g.testIds]), [
    ['draft-defect', ['one']], ['notify-owner', ['two', 'three']], ['draft-defect', ['four']],
  ])
})

test('without a matching health signal an auth error needs review', () => {
  const failures = [{ id: 'a', steps: [auth] }]
  assert.equal(triage(failures)[0].action, 'manual-review')
  assert.equal(triage(failures, 'up')[0].action, 'manual-review')
  for (const change of [{ method: 'GET' }, { path: '/orders' }, { status: 401 }]) {
    assert.equal(triage([{ id: 'b', steps: [{ ...auth, ...change }] }], 'down')[0].action, 'manual-review')
  }
})

test('changed or missing assertions block locator proposals', () => {
  const groups = triage([
    { id: 'a', steps: [{ ...locator, before: 'total = 80', after: 'total = 100' }] },
    { id: 'b', steps: [locator] },
  ])
  assert.deepEqual(groups.map(g => g.action), ['manual-review', 'manual-review'])
})

test('incomplete observations and real data cannot trigger a repair', () => {
  const failures = [
    [], [null, auth], [{ outcome: 'failed' }, auth], [{ ...price, actual: 8000 }],
    [{ kind: 'fixture', outcome: 'failed', fixture: 'account', reason: 'expired', synthetic: false }],
  ].map((steps, i) => ({ id: String(i), steps }))
  const groups = triage(failures, 'down')
  assert.equal(groups.length, failures.length)
  assert.ok(groups.every(g => g.action === 'manual-review'))
  assert.throws(() => triage([failures[0], failures[0]]), /duplicate/)
  assert.deepEqual(triage([]), [])
})

test('the evaluator accepts reordered plans and catches routing and coverage regressions', () => {
  const groups = triage(sample(), 'down')
  const plan = planFor(groups)
  checkPlan(groups, planFor(triage(sample().reverse(), 'down')))
  assert.throws(() => checkPlan(groups, plan.slice(1)))
  assert.throws(() => checkPlan(groups, [{ ...plan[0], owner: 'wrong' }, ...plan.slice(1)]))
  assert.throws(() => checkPlan(groups, [...plan, plan[3]]))
  assert.throws(() => checkPlan(groups, [...plan.slice(0, 3), { ...plan[3], testIds: ['T46'] }]))
})

test('a correct plan still needs one matching delivery receipt for this run', () => {
  const groups = triage(sample(), 'down')
  const receipt = {
    runId: 'night-2', providerId: 'fake-01', status: 'delivered' as const,
    owner: 'identity-on-call', testIds: groups[0].testIds,
  }
  checkNotifications('night-2', groups, [receipt])
  assert.throws(() => checkNotifications('night-2', groups, []))
  assert.throws(() => checkNotifications('night-3', groups, [receipt]))
  assert.throws(() => checkNotifications('night-2', groups, [{ ...receipt, status: 'pending' }]))
  assert.throws(() => checkNotifications('night-2', groups, [{ ...receipt, owner: 'wrong' }]))
  assert.throws(() => checkNotifications('night-2', groups, [receipt, { ...receipt, providerId: 'fake-02' }]))
})
