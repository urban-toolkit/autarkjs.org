---
package: autk-db
title: Analyzing data
---

<script setup>
const centroidDistanceCode = `
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();

// Two touching polygons in the projected workspace CRS (meters).
await db.loadGeojson({
  geojsonFileUrl: '/data/district.geojson',
  sourceCrs: 'EPSG:3395',
  outputTableName: 'districts',
});
await db.loadGeojson({
  geojsonFileUrl: '/data/long-park.geojson',
  sourceCrs: 'EPSG:3395',
  outputTableName: 'parks',
});

await db.spatialQuery({
  tableRootName: 'districts',
  tableJoinName: 'parks',
  near: { distance: 250, useCentroid: true },
});

for (const name of ['districts', 'parks']) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const centroidDistanceGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/district.geojson',
      coordinateFormat: 'EPSG:3395',
      outputTableName: 'districts',
    },
    {
      type: 'geojson',
      geojsonFileUrl: '/data/long-park.geojson',
      coordinateFormat: 'EPSG:3395',
      outputTableName: 'parks',
    },
    {
      type: 'join',
      dataRef: 'districts',
      joinDataRef: 'parks',
      near: { distance: 250, useCentroid: true },
    },
  ],
}`

const centroidDistancePython = `import pyautark as ak

districts = ak.GeoJSON("districts", url="/data/district.geojson", coordinate_format="EPSG:3395")
parks = ak.GeoJSON("parks", url="/data/long-park.geojson", coordinate_format="EPSG:3395")

spec = ak.Spec(
    data=[districts, parks],
    transforms=[
        ak.SpatialJoin(
            root=districts,
            join=parks,
            near=ak.Near(distance=250, use_centroid=True),
        )
    ],
    views=[ak.Map(layers=[ak.Layer(districts), ak.Layer(parks)])],
)
spec.widget()
`

const spatialQueryCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
  geometryColumns: true,
});

await db.spatialQuery({
  tableRootName: 'neighborhoods',
  tableJoinName: 'noise',
});

for (const name of ['neighborhoods', 'noise']) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const spatialQueryGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
    },
  ],
}`

const spatialQueryPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[ak.SpatialJoin(root=neighborhoods, join=noise)],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const groupQueryCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
  geometryColumns: true,
});

await db.spatialQuery({
  tableRootName: 'neighborhoods',
  tableJoinName: 'noise',
  groupBy: [{ column: '*', aggregateFn: 'count' }],
});

for (const name of ['neighborhoods', 'noise']) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const groupQueryGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
      groupBy: [{ column: '*', aggregateFn: 'count' }],
    },
  ],
}`

const groupQueryPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[ak.SpatialJoin(root=neighborhoods, join=noise, group_by=[ak.count()])],
    views=[
        ak.Map(layers=[
            ak.Layer(neighborhoods).encode(color=ak.field("properties.sjoin.count.noise", ak.Scale(scheme="reds")))
        ])
    ],
)
spec.widget()
`

const heatmapCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
  layerType: 'polygons',
});

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
  geometryColumns: true,
});

await db.buildHeatmap({
  tableJoinName: 'noise',
  outputTableName: 'heatmap',
  near: { distance: 250 },
  grid: { rows: 20, columns: 20 },
  groupBy: [{ column: '*', aggregateFn: 'count' }],
});

for (const name of ['neighborhoods', 'noise']) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
const heat = await db.getRaster('heatmap');
console.log('heatmap: ' + heat.features.length + ' features');
console.log(heat.features.slice(0, 3).map((f) => f.properties));
`

const smoothedHeatmapCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
  layerType: 'polygons',
});

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
  geometryColumns: true,
});

const meta = await db.buildHeatmap({
  tableJoinName: 'noise',
  outputTableName: 'heatmap_smooth',
  near: { distance: 250 },
  grid: { rows: 20, columns: 20 },
  groupBy: [
    { column: '*', aggregateFn: 'count' },
    { column: '*', aggregateFn: 'count', normalize: true },
  ],
  smoothingSigma: 1.5,
});

console.log('bands:', meta.bands);
const heat = await db.getRaster('heatmap_smooth');
console.log('heatmap_smooth: ' + heat.features.length + ' features');
console.log(heat.features.slice(0, 3).map((f) => f.properties));
`

const heatmapGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
    {
      type: 'heatmap',
      outputTableName: 'heatmap',
      joinDataRef: 'noise',
      near: { distance: 250 },
      grid: { rows: 20, columns: 20 },
      groupBy: [{ column: '*', aggregateFn: 'count' }],
    },
  ],
}`

const heatmapPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[
        ak.Heatmap(
            source=noise,
            output="heatmap",
            near=ak.Near(distance=250),
            grid=ak.HeatmapGrid(rows=20, columns=20),
            group_by=[ak.count()],
        )
    ],
    views=[ak.Map(layers=[ak.Layer(neighborhoods), ak.Layer("heatmap")])],
)
spec.widget()
`

const matchesSample = {
  properties: {
    sjoin: {
      matches: [
        { id: 1, properties: { key: 1, date: '03/31/2025 11:17:00 PM' } },
      ],
    },
  },
}

const groupedSample = {
  properties: {
    sjoin: {
      count: { noise: 42 },
    },
  },
}

const rawQueryCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

await db.rawQuery({
  query: \`SELECT properties->>'ntaname' AS ntaname,
          CAST(properties->>'shape_area' AS DOUBLE) AS shape_area,
          geometry
          FROM neighborhoods
          WHERE CAST(properties->>'shape_area' AS DOUBLE) > 1000\`,
  output: {
    type: 'CREATE_TABLE',
    tableName: 'large_neighborhoods',
    tableType: 'polygons',
  },
});

for (const name of ['neighborhoods', 'large_neighborhoods']) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const rawQueryGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'sql',
      outputTableName: 'large_neighborhoods',
      query: "SELECT properties->>'ntaname' AS ntaname, CAST(properties->>'shape_area' AS DOUBLE) AS shape_area, geometry FROM neighborhoods WHERE CAST(properties->>'shape_area' AS DOUBLE) > 1000",
      layerType: 'polygons',
    },
  ],
}`
</script>


<style scoped>
.introduction-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.introduction-page table th:first-child,
.introduction-page table td:first-child {
  width: 35%;
}
</style>

<div class="introduction-page">

# Analyzing data

Once data is loaded into DuckDB, Autark supports spatial joins, grid heatmaps, and custom SQL queries. Analysis operations either enrich an existing table in place or create a new table in the workspace.

<ApiOnly mode="js">

With `AutkDb`, call [`spatialQuery()`](/api/autk-db/classes/AutkDb#spatialquery), [`buildHeatmap()`](/api/autk-db/classes/AutkDb#buildheatmap), or [`rawQuery()`](/api/autk-db/classes/AutkDb#rawquery) directly, then inspect the resulting tables with the [retrieving data](./retrieving-data.md) methods.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, analysis steps are declared in the spec's `data` array using `type: 'join'`, `type: 'heatmap'`, and `type: 'sql'`. Entries run in order, and setting `after: 'compute'` schedules a step after GPU compute passes.

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, spatial joins and heatmaps are declared in `ak.Spec(transforms=[...])` with `ak.SpatialJoin` and `ak.Heatmap`, using helper functions such as `ak.Near`, `ak.HeatmapGrid`, `ak.count()`, `ak.avg()`, and `ak.sum()`.

</ApiOnly>

## Spatial queries

A spatial join matches features from a join table onto a root vector table. The root table is always modified in place, and the joined values are written under `properties.sjoin`.

By default, the join uses an intersection predicate and matches features whose geometries overlap. When a proximity radius is provided, the join matches features within that distance in workspace CRS units (for example, meters in `EPSG:3395`). Optional aggregation rules summarize matched rows per root feature instead of storing every match.

<ApiOnly mode="js">

With [`db.spatialQuery()`](/api/autk-db/classes/AutkDb#spatialquery), pass `tableRootName`, `tableJoinName`, optional `near: { distance, useCentroid }`, and optional `groupBy` aggregations.

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'join' }`, pass `dataRef` (root table), `joinDataRef` (join table), optional `near: { distance, useCentroid }`, and optional `groupBy` aggregations.

</ApiOnly>

<ApiOnly mode="python">

With `ak.SpatialJoin()`, pass `root`, `join`, optional `near=ak.Near(distance, use_centroid=...)`, and optional `group_by=[...]` using `ak.count()`, `ak.sum()`, `ak.avg()`, `ak.min()`, `ak.max()`, `ak.weighted()`, or `ak.collect()`.

</ApiOnly>

### Centroid distance versus geometry distance

<ApiOnly :mode="['js', 'grammar']">

Proximity joins default to centroid distance (`useCentroid: true`), which compares the centroids of the root and join geometries. Setting `useCentroid: false` measures the minimum distance between the geometries themselves.

</ApiOnly>

<ApiOnly mode="python">

Proximity joins default to centroid distance (`use_centroid=True`), which compares the centroids of the root and join geometries. Setting `use_centroid=False` measures the minimum distance between the geometries themselves.

</ApiOnly>

<ClientOnly>
  <CodePlayground :code="centroidDistanceCode" :grammar-spec="centroidDistanceGrammar" :python-code="centroidDistancePython" out="console" :auto-run="false" />
</ClientOnly>

For example, a long park can touch a district while their centroids are more than 250 meters apart. Geometry distance includes that park, while centroid distance may exclude it. Both modes use the workspace CRS units, so choose the mode according to whether you care about centers or proximity to the actual shapes.

### Ungrouped joins

Without aggregation, each root feature remains a single row and all matches are written into `properties.sjoin.matches` as an array of `{ id?, properties }` entries, so the root geometry is never duplicated.

<ClientOnly>
  <CodePlayground :code="spatialQueryCode" :grammar-spec="spatialQueryGrammar" :python-code="spatialQueryPython" out="console" :auto-run="false" />
</ClientOnly>

Matches from the `noise` table have the following shape, with an empty `matches` array when a root feature has no match.

<JsonTree :value="matchesSample" open />

### Aggregated joins

When you need a scalar value for thematic rendering or charting, pass aggregation rules to summarize matched features under `properties.sjoin.<aggregateFn>.<key>`. Setting `normalize` to `true` rescales the aggregated value between 0 and 1.

<ClientOnly>
  <CodePlayground :code="groupQueryCode" :grammar-spec="groupQueryGrammar" :python-code="groupQueryPython" out="console" :auto-run="false" />
</ClientOnly>

Each root feature receives a single summarized value per aggregation entry.

<JsonTree :value="groupedSample" open />

### Raster joins

A compact raster table can also be used as the join table. Each decoded cell contributes its center transformed into the workspace CRS rather than computing pixel-area intersections, and numeric aggregates ignore NoData values.

Aggregate keys can contain dots, such as `shadows.jun`. Property paths such as `properties.sjoin.avg.shadows.jun` resolve literal dotted keys, while fully traversable nested paths take precedence.

### Parameters

<ApiOnly mode="js">

| Option | Type | Description |
|---|---|---|
| [`tableRootName`](/api/autk-db/interfaces/SpatialQueryParams#tablerootname) | `string` | Root vector table updated in place. |
| [`tableJoinName`](/api/autk-db/interfaces/SpatialQueryParams#tablejoinname) | `string` | Join table (vector features or compact raster). |
| [`near`](/api/autk-db/interfaces/SpatialQueryParams#near) | `{ distance: number, useCentroid?: boolean }` | Proximity radius in workspace CRS units (`useCentroid` defaults to `true`). |
| [`groupBy`](/api/autk-db/interfaces/SpatialQueryParams#groupby) | `{ column, aggregateFn, normalize? }[]` | Aggregation rules (`count`, `sum`, `avg`, `min`, `max`, `weighted`, `collect`). |
| `workspace` | `string` | Optional workspace name. |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Type | Description |
|---|---|---|
| `type` | `'join'` | Source discriminator. |
| `dataRef` | `string` | Root vector table updated in place. |
| `joinDataRef` | `string` | Join table (vector features or compact raster). |
| `near` | `{ distance: number, useCentroid?: boolean }` | Proximity radius in workspace CRS units (`useCentroid` defaults to `true`). |
| `groupBy` | `{ column, aggregateFn?, normalize? }[]` | Aggregation rules (`count`, `sum`, `avg`, `min`, `max`, `weighted`, `collect`). |
| `workspace` | `string` | Optional workspace name. |
| `after` | `'compute'` | Optional phase ordering after compute passes. |

</ApiOnly>

<ApiOnly mode="python">

| Parameter | Type | Description |
|---|---|---|
| `root` | `Source \| str` | Root vector table updated in place. |
| `join` | `Source \| str` | Join table (vector features or compact raster). |
| `near` | `ak.Near` | `ak.Near(distance, use_centroid=True)` proximity filter in workspace CRS units. |
| `group_by` | `list[Aggregation]` | Aggregation helpers (`ak.count()`, `ak.sum()`, `ak.avg()`, `ak.min()`, `ak.max()`, `ak.weighted()`, `ak.collect()`), each with optional `normalize=True`. |
| `workspace` | `str` | Optional workspace name. |

</ApiOnly>

## Build heatmap

Heatmap aggregation builds a regular grid over the current [workspace](./workspaces.md) bounding box and aggregates values from a source table within a search radius around each cell center, producing a raster table.

<ClientOnly>
  <CodePlayground :code="heatmapCode" :grammar-spec="heatmapGrammar" :python-code="heatmapPython" out="console" :auto-run="false" />
</ClientOnly>

:::warning Workspace bounds
Heatmaps span the current workspace bounding box, which in practice comes from previously loaded OSM or GeoJSON layers (see [Loading data](./loading-data.md)).
:::

### Bands and smoothing

Each aggregation entry produces one raster band with positional IDs (`band_1`, `band_2`, …) in declaration order. When counting, `'*'` counts all matched rows, while a named column counts only non-null values.

<ClientOnly>
  <CodePlayground :code="smoothedHeatmapCode" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

With `buildHeatmap()`, setting `normalize: true` on a `groupBy` entry rescales that band to 0–1 across the grid and appends `_norm` to its label. Passing `smoothingSigma` (`0` to `32` grid cells, default `0`) applies a Gaussian blur to every band **after** aggregation and normalization. Smoothed counts may be fractional, and finer grids need a larger sigma to cover the same physical distance. Try lowering `smoothingSigma` to `0` above to compare the raw aggregation.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, every `groupBy` entry requires `aggregateFn` and supports `count`, `sum`, `avg`, `min`, `max`, and `weighted` (`collect` is not valid on heatmaps). Omitting `groupBy` creates a single count band.

:::info autk-grammar support
[Grammar PR #53](https://github.com/urban-toolkit/autk-grammar/pull/53) adds `smoothingSigma` in grid cells, applied after aggregation and normalization.
:::

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, `ak.Heatmap` accepts all aggregation helpers except `ak.collect()`. In 0.2.0, passing `normalize=True` inside `ak.Heatmap`'s `group_by` is unsupported and raises a validation error.

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `group_by=[ak.count(normalize=True)]` and `smoothing_sigma=1.5` on `ak.Heatmap`. Sigma is measured in cells. Omit it to compare the unsmoothed band.
:::

</ApiOnly>

### Parameters

<ApiOnly mode="js">

| Option | Type | Description |
|---|---|---|
| [`tableJoinName`](/api/autk-db/interfaces/BuildHeatmapParams#tablejoinname) | `string` | Source table whose features are aggregated. |
| [`outputTableName`](/api/autk-db/interfaces/BuildHeatmapParams#outputtablename) | `string` | Output raster table name. |
| [`near`](/api/autk-db/interfaces/BuildHeatmapParams#near) | `{ distance: number, useCentroid?: boolean }` | Search radius around each cell center in workspace CRS units. |
| [`grid`](/api/autk-db/interfaces/BuildHeatmapParams#grid) | `{ rows: number, columns: number }` | Grid resolution. |
| [`groupBy`](/api/autk-db/interfaces/BuildHeatmapParams#groupby) | `{ column, aggregateFn, normalize? }[]` | Per-band aggregations (`count`, `sum`, `avg`, `min`, `max`, `weighted`). |
| `smoothingSigma` | `number` | Optional Gaussian blur radius in grid cells (`0` to `32`, default `0`). |
| `workspace` | `string` | Optional workspace name. |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Type | Description |
|---|---|---|
| `type` | `'heatmap'` | Source discriminator. |
| `joinDataRef` | `string` | Source table whose features are aggregated. |
| `outputTableName` | `string` | Output raster table name. |
| `near` | `{ distance: number, useCentroid?: boolean }` | Search radius around each cell center in workspace CRS units. |
| `grid` | `{ rows: number, columns: number }` | Grid resolution. |
| `groupBy` | `{ column, aggregateFn, normalize? }[]` | Optional per-band aggregations (`count`, `sum`, `avg`, `min`, `max`, `weighted`). |
| `workspace` | `string` | Optional workspace name. |
| `after` | `'compute'` | Optional phase ordering after compute passes. |

</ApiOnly>

<ApiOnly mode="python">

| Parameter | Type | Description |
|---|---|---|
| `source` | `Source \| str` | Source table whose features are aggregated. |
| `output` | `str` | Output raster table name. |
| `near` | `ak.Near` | Search radius around each cell center in workspace CRS units. |
| `grid` | `ak.HeatmapGrid` | Grid resolution (`ak.HeatmapGrid(rows=..., columns=...)`). |
| `group_by` | `list[Aggregation]` | Optional per-band aggregations (any helper except `ak.collect()`). |
| `workspace` | `str` | Optional workspace name. |

</ApiOnly>

## Raw SQL {#raw-sql}

While spatial joins and heatmaps cover common spatial analysis patterns, Autark also exposes DuckDB SQL directly so you can write custom `SELECT` or `WITH` queries against tables in the current [workspace](./workspaces.md).

<ApiOnly mode="js">

With [`rawQuery()`](/api/autk-db/classes/AutkDb#rawquery), set `output.type` to `'RETURN_OBJECT'` to receive plain JavaScript row objects, or `'CREATE_TABLE'` (with `tableName` and optional `tableType` / `source`) to register the result as a new table in the workspace.

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'sql' }`, the query result is always saved as a new table named `outputTableName`. Provide `layerType` when the query returns a `geometry` column to draw on a map; without `layerType`, the result is stored as a plain table for plots.

</ApiOnly>

<ClientOnly>
  <CodePlayground :code="rawQueryCode" :grammar-spec="rawQueryGrammar" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `ak.Sql("ranked", "SELECT * FROM stations ORDER BY trips DESC")` in `transforms`. A subsequent plot can read `"ranked"`. See the [workspace query](/pyautark/#query-a-named-workspace).
:::

</ApiOnly>

<ApiOnly mode="js">

### Parameters

| Option | Type | Description |
|---|---|---|
| `query` | `string` | Single `SELECT` or `WITH` SQL statement. |
| `output.type` | `'CREATE_TABLE'` \| `'RETURN_OBJECT'` | Save as a workspace table or return row objects directly. |
| `output.tableName` | `string` | New table name when `type` is `'CREATE_TABLE'`. |
| `output.source` | `TableSource` | Optional source metadata for the created table. |
| `output.tableType` | `LayerType` | Optional layer type for spatial rendering. |

</ApiOnly>

<ApiOnly mode="grammar">

### Parameters

| Option | Type | Description |
|---|---|---|
| `type` | `'sql'` | Source discriminator. |
| `outputTableName` | `string` | Name of the new table created by the query. |
| `query` | `string` | Single `SELECT` or `WITH` SQL statement. |
| `layerType` | `LayerType` | Optional layer type when the query returns a `geometry` column. |
| `workspace` | `string` | Optional workspace name. |
| `after` | `'compute'` | Optional phase ordering after compute passes. |

</ApiOnly>

For region and origin–destination queries, [Named selections](./named-selections) compiles geographic places and flows into predicates for scalar coordinates or projected geometry columns.

:::warning Raw query limitations
- Queries run against the **current workspace** only.
- Supply **one** `SELECT` or `WITH` statement; stacked statements are rejected. A trailing semicolon is allowed.
- Quoting and statement validation protect construction boundaries, not untrusted user input. Keep custom SQL expressions trusted.
- Mutating statements such as `INSERT`, `UPDATE`, `DELETE`, `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, and `REPLACE` are rejected.
:::

</div>
