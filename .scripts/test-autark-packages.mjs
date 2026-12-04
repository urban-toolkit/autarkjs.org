import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const version = '5.0.0-rc.3'
const packages = ['autk', 'autk-core', 'autk-db', 'autk-map', 'autk-plot', 'autk-compute']
  .map(name => `@urban-toolkit/${name}`)
const site = JSON.parse(await readFile('package.json', 'utf8'))
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'))

test('all six Autark packages come from the exact registry release', () => {
  for (const name of packages) {
    assert.equal(site.dependencies[name], version)
    const entry = lock.packages[`node_modules/${name}`]
    assert.equal(entry.version, version)
    assert.match(entry.resolved, /^https:\/\/registry\.npmjs\.org\//)
    assert.match(entry.integrity, /^sha512-/)
  }
  assert.equal(Object.values(lock.packages).filter(entry => entry.resolved?.startsWith('file:vendor/')).length, 0)
})

test('the published packages expose the new cross-module APIs', async () => {
  const core = await import('@urban-toolkit/autk-core')
  const db = await import('@urban-toolkit/autk-db')
  const map = await import('@urban-toolkit/autk-map')
  const plot = await import('@urban-toolkit/autk-plot')
  const compute = await import('@urban-toolkit/autk-compute')
  for (const value of [core.NamedSelection, db.selectionSql, db.regionPredicate, db.isVectorFeatureCollection,
    db.AutkDb.prototype.destroy, map.RegionDrawer, map.AutkMap.prototype.updateUi,
    map.AutkMap.prototype.createNamedSelection, plot.AutkPlot.prototype.setAnnotations, compute.GpuPipeline]) {
    assert.equal(typeof value, 'function')
  }
  const selection = new core.NamedSelection('Region', '#126a82')
  selection.addPlace({ kind: 'feature', layer: 'zones', id: 'south' })
  assert.match(db.selectionSql(selection, { pickup: { links: { zones: 'zone_id' } } }, { at: ['pickup'] }), /south/)
})
