---
package: autk-compute
title: Patterns
---

<script setup>
const writeBackCode = `
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();
await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const compute = new AutkComputeEngine();
const enriched = await compute.gpgpuPipeline({
  collection: await db.getLayer('neighborhoods'),
  variableMapping: { area: 'shape_area', perimeter: 'shape_leng' },
  resultField: 'compactness',
  wgslBody: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
});

await db.updateTable({
  tableName: 'neighborhoods',
  strategy: 'replace',
  data: enriched,
});

await db.rawQuery({
  query: \`SELECT properties->>'ntaname' AS name,
          CAST(properties->'compute'->>'compactness' AS DOUBLE) AS compactness
          FROM neighborhoods
          ORDER BY compactness DESC
          LIMIT 5\`,
  output: { type: 'CREATE_TABLE', tableName: 'top_compact' },
});

const neighs = await db.getLayer('neighborhoods');
console.log('neighborhoods: ' + neighs.features.length + ' features');
console.log(neighs.features.slice(0, 3).map((f) => f.properties));
const top = await db.getTable('top_compact');
console.log('top_compact: ' + top.length + ' rows');
console.log(top.slice(0, 3));
`

const writeBackGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'sql',
      after: 'compute',
      outputTableName: 'top_compact',
      query: "SELECT properties->>'ntaname' AS name, CAST(properties->'compute'->>'compactness' AS DOUBLE) AS compactness FROM neighborhoods ORDER BY compactness DESC LIMIT 5",
    },
  ],
  compute: [
    {
      dataRef: 'neighborhoods',
      attributes: { area: 'shape_area', perimeter: 'shape_leng' },
      outputColumnName: 'compactness',
      wgslFunction: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
      writeBack: true,
    },
  ],
}`

const linkedComputeCode = `
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';
import { ColorMapInterpolator } from '@urban-toolkit/autk-core';
import { AutkMap } from '@urban-toolkit/autk-map';
import { AutkPlot } from '@urban-toolkit/autk-plot';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((r) => r.json());
const compute = new AutkComputeEngine();
const enriched = await compute.gpgpuPipeline({
  collection: neighborhoods,
  variableMapping: { area: 'shape_area', perimeter: 'shape_leng' },
  resultField: 'compactness',
  wgslBody: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
});

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('neighborhoods', { collection: enriched, type: 'polygons' });
map.updateColorMap('neighborhoods', {
  colorMap: { interpolator: ColorMapInterpolator.SEQ_BLUES },
});
map.updateThematic('neighborhoods', {
  collection: enriched,
  property: 'properties.compute.compactness',
});
map.updateRenderInfo('neighborhoods', { isColorMap: true });
map.draw();

new AutkPlot(plot, {
  type: 'barchart',
  collection: enriched,
  attributes: { axis: ['ntaname', 'compute.compactness'] },
  labels: { axis: ['Neighborhood', 'Compactness'], title: 'Compactness by neighborhood' },
  width: plot.clientWidth || 520,
  height: 320,
  margins: { left: 56, right: 20, top: 44, bottom: 90 },
});
`

const linkedComputeGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  compute: [
    {
      dataRef: 'neighborhoods',
      attributes: { area: 'shape_area', perimeter: 'shape_leng' },
      outputColumnName: 'compactness',
      wgslFunction: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'neighborhoods',
        getFnv: 'compute.compactness',
        colorMapInterpolator: 'interpolateBlues',
        legend: true,
      },
    ],
  },
  plot: {
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['ntaname', 'compute.compactness'],
    title: 'Compactness by neighborhood',
    width: 640,
    height: 320,
  },
  layout: { type: 'vertical', gap: 12 },
}`

const linkedComputePython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

compactness = ak.Compute.gpgpu(
    source=neighborhoods,
    variable_mapping={"area": "shape_area", "perimeter": "shape_leng"},
    result_field="compactness",
    wgsl_body="return (4.0 * 3.1415927 * area) / (perimeter * perimeter);",
)

spec = ak.Spec(
    data=[neighborhoods],
    transforms=[compactness],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field("compute.compactness", ak.Scale(scheme="blues"))
                )
            ]
        ),
        ak.Barchart(
            source=neighborhoods,
            x="ntaname",
            y="compute.compactness",
            title="Compactness by neighborhood",
            width=640,
            height=320,
        ),
    ],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`

const selectionRenderCode = `
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';
import { ColorMapInterpolator } from '@urban-toolkit/autk-core';
import { AutkDb } from '@urban-toolkit/autk-db';
import { AutkMap, MapEvent } from '@urban-toolkit/autk-map';

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: '/data/lower_mnt.osm.pbf',
  outputTableName: 'mnt',
  queryArea: { bbox: [-74.014, 40.704, -74.008, 40.709] },
  autoLoadLayers: { layers: ['surface', 'parks', 'water', 'buildings'] },
});

const surface = await db.getLayer('mnt_surface');
const parks = await db.getLayer('mnt_parks');
const water = await db.getLayer('mnt_water');
const buildings = await db.getLayer('mnt_buildings');

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('surface', { collection: surface, type: 'surface' });
map.loadCollection('parks', { collection: parks, type: 'parks' });
map.loadCollection('water', { collection: water, type: 'water' });
map.loadCollection('buildings', { collection: buildings, type: 'buildings' });
map.updateRenderInfo('buildings', { isClick: true, opacity: 0.75 });
map.draw();

console.log('Click any building on the map to evaluate its facade windows.');

const compute = new AutkComputeEngine();
let hasWindows = false;

map.events.on(MapEvent.CLICK, async ({ selection, layerId }) => {
  if (layerId !== 'buildings' || selection.length === 0) return;

  const pickedIndex = selection[selection.length - 1];
  const picked = buildings.features[pickedIndex];
  if (!picked) return;

  const windows = await compute.renderPipeline({
    layers: [
      { id: 'parks', collection: parks, type: 'parks' },
      { id: 'water', collection: water, type: 'water' },
      { id: 'buildings', collection: buildings, type: 'buildings' },
    ],
    viewpoints: {
      collection: { type: 'FeatureCollection', features: [picked] },
      strategy: { type: 'building-windows', floors: 4 },
    },
    aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
    tileSize: 64,
  });

  if (hasWindows) map.removeLayer('windows');
  map.loadCollection('windows', { collection: windows, type: 'points' });
  map.updateColorMap('windows', {
    colorMap: { interpolator: ColorMapInterpolator.SEQ_BLUES },
  });
  map.updateThematic('windows', {
    collection: windows,
    property: 'properties.compute.render.classes.sky',
  });
  map.updateRenderInfo('windows', { isColorMap: true, renderInfo: { pointSize: 10 } });
  map.draw();
  hasWindows = true;

  const mean = (key) =>
    windows.features.reduce((sum, f) => sum + (f.properties?.compute?.render?.classes?.[key] ?? 0), 0) /
    Math.max(1, windows.features.length);

  console.log({
    buildingIndex: pickedIndex,
    windows: windows.features.length,
    meanSky: Number(mean('sky').toFixed(3)),
    meanParks: Number(mean('parks').toFixed(3)),
    meanWater: Number(mean('water').toFixed(3)),
  });
});
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 24%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Patterns

GPU computation is strongest when combined with DuckDB queries, thematic maps, and linked plots. This page covers the most common end-to-end pipelines.

## Compute → write back → SQL query

When a derived metric should feed downstream SQL queries, spatial joins, or heatmaps, write the computed collection back into DuckDB.

<ClientOnly>
  <CodePlayground :code="writeBackCode" :grammar-spec="writeBackGrammar" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

In `autark`, call `db.updateTable({ tableName, strategy: 'replace', data: enriched })` after `gpgpuPipeline()` or `renderPipeline()`, then query `properties->'compute'->>'<field>'` with `db.rawQuery()` or `db.spatialQuery()`.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, set `writeBack: true` on the compute pass and `after: 'compute'` on any downstream `sql`, `join`, `heatmap`, `update`, or `drop` data source that reads the computed result.

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Set `write_back=True` on the compute pass and `after="compute"` on the downstream `ak.Sql`, `ak.SpatialJoin` or `ak.Heatmap`. For example, [rank neighborhoods by compactness](https://github.com/urban-toolkit/pyautark/blob/9261e2052e88743be2fe176fb385e203a43da1b5/examples/python/write_back_sql.py) after writing GPU results to the database.
:::

</ApiOnly>

## Compute → map and plot

Because both GPU pipelines write results into `feature.properties.compute`, the same enriched table can drive a thematic map and a chart side by side.

<ClientOnly>
  <CodePlayground
    :code="linkedComputeCode"
    :grammar-spec="linkedComputeGrammar"
    :python-code="linkedComputePython"
    out="dom"
    :auto-run="false"
    :canvas-height="360"
    :mounts="[{ name: 'plot', height: 340 }]"
  />
</ClientOnly>

<ApiOnly mode="grammar">

## Shorthand urban passes

In addition to custom WGSL (`gpgpu`) and `render` passes, `autk-grammar` provides two built-in compute passes for common urban geometry workflows.

| Pass | Required options | Output |
|---|---|---|
| `type: 'windows'` | `dataRef`, `outputTableName`, optional `floors` | Point table of generated building facade windows. |
| `type: 'clusters'` | `dataRef`, `outputColumnName` (or `outputTableName`) | Connected-component cluster IDs for touching buildings. |

Both passes accept `writeBack: true` when downstream `after: 'compute'` SQL or join steps need to query the generated windows or cluster IDs.

</ApiOnly>

## Selection → focused render analysis

Running render analysis across an entire district at high sampling density can be expensive when the user only wants to inspect one building at a time. A common interactive pattern is to run `renderPipeline()` on demand when a feature is picked on the map:

1. Enable `isClick: true` on the target layer and listen to `MapEvent.CLICK`.
2. Wrap the picked feature (or selection subset) into a small `FeatureCollection` for `viewpoints`, while keeping the full surrounding context in `layers`.
3. Display the returned viewpoints (such as generated facade windows) or aggregated visibility scores back on the map.

Click any building below after running the example to sample its facade windows and color them by sky exposure.

<ClientOnly>
  <CodePlayground :code="selectionRenderCode" out="both" :auto-run="false" :canvas-height="380" />
</ClientOnly>

<ApiOnly :mode="['grammar', 'python']">

:::info Event-driven compute support
Re-running GPU compute passes in response to map clicks is currently an imperative `autark` workflow. In `autk-grammar` and `pyautark`, precompute visibility across the dataset up front or listen to host map events (see [Composing views](/autk-plot/composing-views)).
:::

</ApiOnly>

:::tip Self-occlusion when inspecting object visibility
If your viewpoints sit inside a picked building's footprint rather than outside its facades (for example, vertical viewpoints along a building center for building-to-building `objects` aggregation), filter the picked building out of the scene `layers` before calling `renderPipeline()` so it does not occlude its neighbors.
:::

See the live gallery examples [Calculate a view score](/gallery/examples/a07) and [Analyze visibility](/gallery/examples/a08) for full interactive applications built on this pattern.

</div>
