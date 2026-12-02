import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const directory = 'vendor/autark-5.0.0-rc.1'
const manifest = JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8'))
const site = JSON.parse(await readFile('package.json', 'utf8'))

test('all six candidate packages share the pinned committed source', () => {
  assert.equal(manifest.commit, 'a69ae598ffd6e2abeeeb839eaa687bba946fbbf6')
  assert.equal(manifest.packages.length, 6)
  assert.equal(new Set(manifest.packages.map(pkg => pkg.name)).size, 6)
})

for (const pkg of manifest.packages) {
  test(`${pkg.name} installs the verified RC archive`, async () => {
    const path = `${directory}/${pkg.filename}`
    assert.equal(pkg.version, '5.0.0-rc.1')
    assert.equal(site.dependencies[pkg.name], `file:${path}`)
    const integrity = `sha512-${createHash('sha512').update(await readFile(path)).digest('base64')}`
    assert.equal(integrity, pkg.integrity)
    const packed = JSON.parse(execFileSync('tar', ['-xOf', path, 'package/package.json'], { encoding: 'utf8' }))
    const installed = JSON.parse(await readFile(`node_modules/${pkg.name}/package.json`, 'utf8'))
    assert.equal(packed.version, pkg.version)
    assert.equal(installed.version, pkg.version)
    for (const [name, version] of Object.entries(packed.dependencies ?? {})) {
      if (manifest.packages.some(candidate => candidate.name === name)) assert.equal(version, pkg.version)
    }
  })
}

test('the installed candidate exposes the new cross-module APIs', async () => {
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
