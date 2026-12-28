import { readFileSync } from 'node:fs'
import { sample } from './sample.ts'
import { triage } from './triage.ts'
import { checkPlan, planFor } from './evaluate.ts'

const failures = sample()
const health = 'down' // Independent, simulated service health for the same run.
const groups = triage(failures, health)
const [option, path] = process.argv.slice(2)

if (option === '--input') {
  console.log(JSON.stringify({ health, failures }, null, 2))
} else if (option === '--plan') {
  console.log(JSON.stringify(planFor(groups), null, 2))
} else if (option === '--check' && path) {
  try {
    checkPlan(groups, JSON.parse(readFileSync(path, 'utf8')))
    console.log('PASS — all proposed routes, recipients and test IDs match the reference.')
  } catch (error) {
    console.error('FAIL —', error instanceof Error ? error.message : error)
    process.exitCode = 1
  }
} else if (!option) {
  console.log(failures.length + ' synthetic failures → ' + groups.length + ' proposed actions')
  for (const group of groups) {
    console.log(String(group.testIds.length).padStart(2), group.action, '→', group.owner)
    console.log('   ' + Object.entries(group.evidence).map(([k, v]) => k + '=' + v).join('  '))
  }
  console.log('Dry run. All actions await review.')
} else {
  throw new Error('Usage: node demo.ts [--input | --plan | --check plan.json]')
}
