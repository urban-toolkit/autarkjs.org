---
package: autk-compute
title: Overview
---

<script setup>
const gpgpuCode = `
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();
await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const compute = new AutkComputeEngine();
const result = await compute.gpgpuPipeline({
  collection: await db.getLayer('neighborhoods'),
  variableMapping: { area: 'shape_area', perimeter: 'shape_leng' },
  resultField: 'compactness',
  wgslBody: 'return (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
});

console.log('neighborhoods: ' + result.features.length + ' features');
console.log(result.features.slice(0, 3).map((f) => f.properties));
`

const gpgpuGrammar = `{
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
}`

const gpgpuPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    transforms=[
        ak.Compute.gpgpu(
            source=neighborhoods,
            variable_mapping={"area": "shape_area", "perimeter": "shape_leng"},
            result_field="compactness",
            wgsl_body="return (4.0 * 3.1415927 * area) / (perimeter * perimeter);",
        )
    ],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const renderCode = `
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: '/data/lower_mnt.osm.pbf',
  outputTableName: 'mnt',
  queryArea: { bbox: [-74.015, 40.703, -74.003, 40.713] },
  autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
});

const roads = await db.getLayer('mnt_roads');
const buildings = await db.getLayer('mnt_buildings');

const compute = new AutkComputeEngine();
const sky = await compute.renderPipeline({
  layers: [{ id: 'buildings', collection: buildings, type: 'buildings' }],
  viewpoints: { collection: roads, sampling: { directions: 1 } },
  aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
  tileSize: 64,
});

for (const { name } of db.getLayersMetadata()) {
  const fc = await db.getLayer(name);
  console.log(name + ': ' + fc.features.length + ' features');
  console.log(fc.features.slice(0, 3).map((f) => f.properties));
}
console.log('sky: ' + sky.features.length + ' features');
console.log(sky.features.slice(0, 3).map((f) => f.properties));
`

const renderGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.003, 40.713] },
      autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
    },
  ],
  compute: [
    {
      type: 'render',
      outputTableName: 'sky',
      layers: [{ id: 'buildings', dataRef: 'mnt_buildings', type: 'buildings' }],
      viewpoints: { dataRef: 'mnt_roads', sampling: { directions: 1 } },
      aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
      tileSize: 64,
    },
  ],
}`

const renderPython = `import pyautark as ak

osm = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.003, 40.713),
    layers=["surface", "roads", "buildings"],
    source="pbf",
    pbf_file_url="/data/lower_mnt.osm.pbf",
)

sky = ak.Compute.render(
    output="sky",
    layers=[{"id": "buildings", "source": "mnt_buildings", "type": "buildings"}],
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 1}},
    aggregation={"type": "classes", "includeBackground": True, "backgroundLayerType": "sky"},
    tile_size=64,
)

spec = ak.Spec(
    data=[osm],
    transforms=[sky],
    views=[ak.Map(layers=[ak.Layer("sky")])],
)
spec.widget()
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 26%;
  white-space: nowrap;
}
</style>

<div class="package-page">

<h1 id="autk-compute" class="package-title">autk-compute <PackageBadge pkg="autk-compute" color="10b981" /></h1>

Autark runs GPU-accelerated urban analyses directly in the browser with [WebGPU](https://webgpu.org/), storing derived results under `feature.properties.compute` so they flow straight into thematic maps, charts, or DuckDB tables.

**Key capabilities**

- Run **custom WGSL** over every feature in parallel with scalars, per-feature arrays, matrices, and global uniforms.
- Bind feature **geometry** (points, lines, polygons, and their components) topologically without inventing edges between separate parts.
- Derive one or multiple **result columns** per feature in a single GPU dispatch.
- Analyze a **3D scene** from sampled viewpoints for sky exposure, shadows, visibility, and view scores.
- Choose **viewpoint sampling** (centroids or building windows) and **aggregation** (by class or by object) per run.

## Package installation

<ApiTabs>
  <template #js>

```bash
npm install @urban-toolkit/autk-compute
# or full toolkit
npm install @urban-toolkit/autk
```

  </template>
  <template #grammar>

```bash
npm install @urban-toolkit/autk-grammar
```

  </template>
  <template #python>

```bash
pip install pyautark
pip install "pyautark[widget]"      # Jupyter widget (anywidget)
pip install "pyautark[validation]"  # JSON Schema validation
pip install "pyautark[desktop]"     # Native desktop window (pywebview)
```

  </template>
</ApiTabs>

## The two pipelines

GPU computation is organized around two complementary pipelines.

| Pipeline | What it does | Typical output |
|---|---|---|
| **Property computation** | Runs a custom WGSL expression over every feature in parallel | New scalar or multi-column properties under `properties.compute` |
| **Render analysis** | Renders a 3D scene from sampled viewpoints and aggregates what each viewpoint sees | Visibility, sky exposure, class shares, and object scores under `properties.compute.render` |

<ApiOnly mode="grammar">

In addition to `gpgpu` and `render` passes, `autk-grammar` also includes shorthand `type: 'windows'` (generate building window points) and `type: 'clusters'` (group touching buildings) compute passes.

</ApiOnly>

### Property computation

Property computation evaluates a WGSL body for every feature and writes the result under `properties.compute.<field>`.

<ClientOnly>
  <CodePlayground :code="gpgpuCode" :grammar-spec="gpgpuGrammar" :python-code="gpgpuPython" out="console" :auto-run="false" />
</ClientOnly>

### Render analysis

Render analysis samples viewpoints across the scene and aggregates visible classes or objects into `properties.compute.render`. With the default `centroid` strategy, metrics enrich a copy of the viewpoints collection; `building-windows` produces a derived collection of window points instead (see [Output shape](./render-analysis#output-shape)).

<ClientOnly>
  <CodePlayground :code="renderCode" :grammar-spec="renderGrammar" :python-code="renderPython" out="console" :auto-run="false" />
</ClientOnly>

## When to use GPU compute

Use GPU compute for **per-feature WGSL formulas** or **view-based 3D analysis**. For filtering, grouping, counting, and spatial joins, SQL and DuckDB in [autk-db](/autk-db/) are usually simpler and faster to write.

| Scenario | Best tool |
|---|---|
| SQL filtering, grouping, counting, and spatial joins | `autk-db` |
| Simple arithmetic already easy to express in SQL | `autk-db` |
| Custom per-feature formulas over many features or geometries | Property computation (GPGPU) |
| Visibility, sky exposure, view quality, and line-of-sight metrics | Render analysis |

---

[API Reference →](/api/autk-compute/globals)

</div>
