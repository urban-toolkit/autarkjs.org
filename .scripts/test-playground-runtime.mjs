import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PlaygroundResources } from '../playground/resources.js'
import { captureConsole } from '../playground/runtime.js'

test('runs own and dispose their resources in reverse construction order', async () => {
  const calls = []
  class Resource {
    constructor(name) { this.name = name }
    async destroy() { calls.push(this.name); await Promise.resolve() }
  }
  const owner = new PlaygroundResources()
  const Owned = owner.track(Resource)
  assert.ok(new Owned('database') instanceof Resource)
  new Owned('map')
  new Owned('plot')
  await owner.dispose()
  assert.deepEqual(calls, ['plot', 'map', 'database'])
  await owner.dispose()
  assert.equal(calls.length, 3)
  new Owned('next run')
  await owner.dispose()
  assert.equal(calls.at(-1), 'next run')
})

test('a failed destroy does not prevent cleanup of the other resources', async () => {
  const owner = new PlaygroundResources()
  const calls = []
  class Resource {
    constructor(name) { this.name = name }
    destroy() { calls.push(this.name); if (this.name === 'bad') throw new Error('failed') }
  }
  const Owned = owner.track(Resource)
  new Owned('good')
  new Owned('bad')
  await assert.rejects(owner.dispose(), AggregateError)
  assert.deepEqual(calls, ['bad', 'good'])
  await owner.dispose()
})

test('clearing console results preserves all arguments from the next interaction', () => {
  const values = []
  const console = captureConsole(value => values.push(value), () => { values.length = 0 })
  console.log('old', [0])
  console.clear()
  console.log('Selected:', [1, 2])
  assert.deepEqual(values, ['Selected:', [1, 2]])
})
