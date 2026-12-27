import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const workflow = readFileSync(resolve(process.cwd(), '../.github/workflows/deploy-landing.yml'), 'utf8')

describe('landing deployment ref contract', () => {
  it('only deploys on master pushes and explicitly dispatched master builds, never release tags', () => {
    const triggers = workflow.split('\n').slice(0, workflow.split('\n').findIndex(line => /^concurrency:/.test(line))).join('\n')
    expect(triggers).toMatch(/^\s{2}push:\s*$/m)
    expect(triggers).toMatch(/^\s{4}branches:\s*\[master\]\s*$/m)
    expect(triggers).toMatch(/^\s{2}workflow_dispatch:\s*$/m)
    expect(triggers).not.toMatch(/^\s{2}release:/m)
  })

  it('blocks tag and non-master dispatch refs before building or deploying', () => {
    expect(workflow).toMatch(/^\s{2}build:\r?\n\s{4}if: \x24\{\{ github\.ref == 'refs\/heads\/master' \}\}/m)
    expect(workflow).toMatch(/^\s{2}deploy:\r?\n\s{4}if: \x24\{\{ github\.ref == 'refs\/heads\/master' \}\}/m)
    expect(workflow).toMatch(/^\s{10}ref: refs\/heads\/master\s*$/m)
  })
})
