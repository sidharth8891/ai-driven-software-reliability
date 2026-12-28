import assert from 'node:assert/strict'
import type { Group } from './triage.ts'

export function planFor(groups: Group[]) {
  return groups.map(({ action, owner, testIds }) => ({ action, owner, testIds }))
}

// Order does not matter. Missing, extra or duplicate groups and IDs do.
function canonical(plan: unknown) {
  assert.ok(Array.isArray(plan), 'Expected a JSON array of proposed actions')
  return plan.map(row => {
    assert.ok(row && typeof row === 'object')
    assert.deepEqual(Object.keys(row).sort(), ['action', 'owner', 'testIds'])
    assert.ok(Array.isArray(row.testIds) && row.testIds.every((id: unknown) => typeof id === 'string'))
    return { ...row, testIds: [...row.testIds].sort() }
  }).sort((a, b) => String(a.testIds[0]).localeCompare(String(b.testIds[0])))
}

export function checkPlan(reference: Group[], proposed: unknown) {
  assert.deepEqual(canonical(proposed), canonical(planFor(reference)))
}

type Receipt = {
  runId: string
  providerId: string
  owner: string
  testIds: string[]
  status: 'delivered' | 'pending' | 'failed'
}

// Evaluate independent delivery records for one run. This function never sends a message.
export function checkNotifications(runId: string, reference: Group[], receipts: Receipt[]) {
  const expected = reference.filter(group => group.action === 'notify-owner')
  const delivered = receipts.filter(receipt => receipt.runId === runId)
  const ids = new Set<string>()
  for (const receipt of delivered) {
    assert.equal(receipt.status, 'delivered')
    assert.ok(receipt.providerId.trim() && !ids.has(receipt.providerId), 'Missing or repeated receipt ID')
    ids.add(receipt.providerId)
  }
  checkPlan(expected, delivered.map(({ owner, testIds }) => ({ action: 'notify-owner', owner, testIds })))
}
