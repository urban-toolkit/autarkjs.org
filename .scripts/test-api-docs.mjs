import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { test } from 'node:test'

const sidebar = await readFile('guide/.vitepress/config.ts', 'utf8')
const modules = ['autk-core', 'autk-db', 'autk-map', 'autk-plot', 'autk-compute']
for (const module of modules) {
  test(`${module} documents the pinned RC version`, async () => {
    const globals = await readFile(`guide/api/${module}/globals.md`, 'utf8')
    assert.match(globals, /> Version: `5\.0\.0-rc\.3`/)
    assert.ok(globals.startsWith(`# ${module}\n`))
  })
}

test('every API sidebar link resolves to generated markdown', async () => {
  for (const [, path] of sidebar.matchAll(/link: '(\/api\/[^']+)'/g)) {
    assert.ok((await stat(`guide${path}.md`)).isFile(), path)
  }
})

test('new selection, lifecycle and compute exports are reachable from the sidebar', async () => {
  for (const path of [
    'autk-core/classes/NamedSelection', 'autk-core/enumerations/SelectionEvent',
    'autk-db/functions/selectionSql', 'autk-db/functions/regionPredicate',
    'autk-db/interfaces/AutkDbInitOptions', 'autk-db/functions/isVectorFeatureCollection',
    'autk-map/classes/RegionDrawer', 'autk-map/classes/SelectionOverlay',
    'autk-map/interfaces/MapUiConfig', 'autk-map/interfaces/MapEventRecord',
    'autk-plot/type-aliases/SelectionShares', 'autk-plot/type-aliases/SeriesShare',
    'autk-compute/classes/GpuPipeline', 'autk-compute/interfaces/ViewOrigin',
  ]) assert.ok(sidebar.includes(`/api/${path}`), path)
  const event = await readFile('guide/api/autk-plot/type-aliases/PlotEventData.md', 'utf8')
  assert.match(event, /SelectionShares/)
  assert.doesNotMatch(event, /FeatureShare\.md\)\[\]/)
})
