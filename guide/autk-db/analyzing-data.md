---
package: autk-db
title: Analyzing data
---

<script setup>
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
    geometryColumns: true
});

const res = await db.spatialQuery({
    tableRootName: 'neighborhoods',
    tableJoinName: 'noise'
});

console.log(res)
`

const groupQueryCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
    geojsonFileUrl: '/data/mnt_neighs.geojson',
    outputTableName: 'neighborhoods'
});

await db.loadCsv({
    csvFileUrl: '/data/mnt_noise.csv',
    outputTableName: 'noise',
    geometryColumns: true
});

const res = await db.spatialQuery({
    tableRootName: 'neighborhoods',
    tableJoinName: 'noise',
    groupBy: [
        {
            column: '*',
            aggregateFn: 'count'
        }
    ]
});

console.log(res)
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

const res = await db.buildHeatmap({
    tableJoinName: 'noise',
    outputTableName: 'heatmap',
    near: { distance: 250 },
    grid: { rows: 20, columns: 20 },
    groupBy: [
        {
            column: '*',
            aggregateFn: 'count'
        }
    ],
    smoothingSigma: 1.5
});

console.log(res)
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

const result = await db.rawQuery({
    query: \`SELECT properties.ntaname, 
             CAST(properties.shape_area AS DOUBLE) AS shape_area
             FROM neighborhoods
             WHERE CAST(properties.shape_area AS DOUBLE) > 1000\`,
    output: { type: 'RETURN_OBJECT' }
});

console.log(result)
`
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

const res = await db.spatialQuery({
  tableRootName: 'districts', tableJoinName: 'parks',
  near: { distance: 250 },
});
console.log(res);
`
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

Once data is loaded into DuckDB, `autk-db` provides methods for spatial analysis and custom SQL queries. Analysis methods update existing tables or create new ones. To inspect the results, use one of the [retrieving data](./retrieving-data.md) methods.

## Spatial queries

[`spatialQuery`](/api/autk-db/classes/AutkDb#spatialquery) performs a spatial join between two tables. The root table is always modified in place, and the joined values are written into `properties.sjoin`.

1. [`tableRootName`](/api/autk-db/interfaces/SpatialQueryParams#tablerootname) and [`tableJoinName`](/api/autk-db/interfaces/SpatialQueryParams#tablejoinname) — The two tables involved in the join. The root must be a vector table and receives the result; the join table provides matching vector features or compact raster cells.

2. [`near`](/api/autk-db/interfaces/SpatialQueryParams#near) — Optional `NEAR` predicate configuration. When provided, [`spatialQuery`](/api/autk-db/classes/AutkDb#spatialquery)  matches features that lie within the specified distance of the root geometries. If
 omitted, the query uses `INTERSECT` and only matches features whose geometries overlap.

:::warning Units depend on projection
 `near.distance` is interpreted in workspace CRS units. For example, when the data uses `EPSG:3395`, distances are measured in meters.
:::

3. [`groupBy`](/api/autk-db/interfaces/SpatialQueryParams#groupby) — Optional aggregation rules applied to the join-side data.

### Raster joins

A compact raster can be `tableJoinName`. Each decoded cell contributes its center transformed to the workspace CRS; joins do not compute pixel-area intersections. Numeric aggregates ignore NoData values. Reload the raster before joining if its in-memory payload is unavailable.

Aggregate keys can contain dots, such as `shadows.jun`. Property paths such as `properties.sjoin.avg.shadows.jun` resolve these literal dotted keys, while fully traversable nested paths take precedence.

### Centroid distance versus geometry distance

[`near.useCentroid`](/api/autk-db/interfaces/NearConfig#usecentroid) defaults to `true`: the distance test compares the centroids of the root and join geometries. Set it to `false` to measure the minimum distance between the geometries themselves.

<ClientOnly>
  <CodePlayground :code="centroidDistanceCode" out="console" :auto-run="false" />
</ClientOnly>

For example, a long park can touch a district while their centroids are more than 250 meters apart. Geometry distance includes that park; centroid distance may exclude it. Both modes use the workspace CRS units, so choose the mode according to whether you care about centers or proximity to the actual shapes.

<ClientOnly>
  <CodePlayground :code="spatialQueryCode" out="console" :auto-run="true" />
</ClientOnly>

Without `groupBy`, each root feature remains a single row. Matches are written to `properties.sjoin.matches` as an array of `{ id?, properties }` entries, so the root geometry is never duplicated. For example, matches from the `noise` table look like:

<JsonTree :value="matchesSample" open />

No match produces an empty `matches` array. When you need a scalar value for thematic rendering or charting, use `groupBy` to aggregate the matches.
### The [`groupBy`](/api/autk-db/interfaces/SpatialQueryParams#groupby) output

Grouping summarizes the matched features instead of returning one join result per match. Aggregated values are written into `properties.sjoin.<aggregateFn>.<key>`.

<ClientOnly>
  <CodePlayground :code="groupQueryCode" out="console" :auto-run="true" />
</ClientOnly>

When [`groupBy`](/api/autk-db/interfaces/SpatialQueryParams#groupby) is used, the matched features are aggregated before being written under `properties.sjoin.<aggregateFn>.<key>`. As a result, the spatial query returns a single summarized row for each root feature.

<JsonTree :value="groupedSample" open />

:::tip Normalization
When `normalize: true` is set, the aggregated value is normalized between 0 and 1.
:::

#### List of `spatialQuery` parameters

<table>
  <thead>
    <tr>
      <th>Option</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="/api/autk-db/interfaces/SpatialQueryParams#tablerootname"><code>tableRootName</code></a></td>
      <td><code>string</code></td>
      <td>Root table name.</td>
    </tr>
    <tr>
      <td><a href="/api/autk-db/interfaces/SpatialQueryParams#tablejoinname"><code>tableJoinName</code></a></td>
      <td><code>string</code></td>
      <td>Join table name.</td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><a href="/api/autk-db/interfaces/SpatialQueryParams#near"><code>near</code></a></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">distance</code>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
          <code style="display:inline-block; line-height:1;">number</code>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span>NEAR distance.</span>
        </div>
      </td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><a href="/api/autk-db/interfaces/SpatialQueryParams#groupby"><code>groupBy</code></a></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">column</code>
            <code style="display:inline-block; line-height:1;">aggregateFn</code>
            <code style="display:inline-block; line-height:1;">normalize</code>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
          <code style="display:inline-block; line-height:1;">string</code>
          <code style="display:inline-block; line-height:1;">AggregateFunction</code>
          <code style="display:inline-block; line-height:1;">boolean</code>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span>Aggregation column.</span>
          <span>Aggregation function.</span>
          <span>Normalize to 0–1.</span>
        </div>
      </td>
    </tr>
  </tbody>
</table>


## Build heatmap

[`buildHeatmap`](/api/autk-db/classes/AutkDb#buildheatmap) creates a grid over the current [workspace](./workspaces.md) bounds and aggregates values from a source table into each grid cell. 

<ClientOnly>
  <CodePlayground :code="heatmapCode" out="console" :auto-run="true" />
</ClientOnly>

:::warning Workspace bounds
[`buildHeatmap`](/api/autk-db/classes/AutkDb#buildheatmap) is built based on workspace bounding box. In practice, this usually comes from previously loaded OSM or GeoJSON layers (see [Loading data](./loading-data.md)).
:::

#### List of `buildHeatmap` parameters

<table>
  <thead>
    <tr>
      <th>Option</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="/api/autk-db/interfaces/BuildHeatmapParams#tablejoinname"><code>tableJoinName</code></a></td>
      <td><code>string</code></td>
      <td>Source table name.</td>
    </tr>
    <tr>
      <td><a href="/api/autk-db/interfaces/BuildHeatmapParams#outputtablename"><code>outputTableName</code></a></td>
      <td><code>string</code></td>
      <td>Output table name.</td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><a href="/api/autk-db/interfaces/BuildHeatmapParams#near"><code>near</code></a></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">distance</code>
          </div>
        </div>
      </td>
      <td><code>number</code></td>
      <td>NEAR distance.</td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><a href="/api/autk-db/interfaces/BuildHeatmapParams#grid"><code>grid</code></a></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">rows</code>
            <code style="display:inline-block; line-height:1;">columns</code>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
          <code style="display:inline-block; line-height:1;">number</code>
          <code style="display:inline-block; line-height:1;">number</code>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span>Grid rows.</span>
          <span>Grid columns.</span>
        </div>
      </td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><a href="/api/autk-db/interfaces/BuildHeatmapParams#groupby"><code>groupBy</code></a></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">column</code>
            <code style="display:inline-block; line-height:1;">aggregateFn</code>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
          <code style="display:inline-block; line-height:1;">string</code>
          <code style="display:inline-block; line-height:1;">HeatmapAggregateFunction</code>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span>Aggregation column.</span>
          <span>Band aggregation.</span>
        </div>
      </td>
    </tr>
  </tbody>
</table>

### Smoothing

`buildHeatmap` aggregates each band independently. A band with `normalize: true` is rescaled to 0–1 across the grid and its label gains `_norm`. Bands keep positional IDs (`band_1`, `band_2`, …) in `groupBy` order; use the returned `bands` metadata when selecting by label.

`smoothingSigma` applies a Gaussian blur to every band **after** aggregation and normalization. It is measured in grid cells, from `0` (no smoothing, the default) to `32`. Smoothed values may be fractional, including counts, so a count heatmap with a sigma above zero no longer reports integers. Use a higher sigma on a finer grid to keep the same physical smoothing distance.

The example above sets `smoothingSigma: 1.5`. Lower it to `0` to compare the raw aggregation.

When counting with `groupBy`, `column: '*'` counts matched rows, while a named column counts only non-null values. A heatmap reads each count into its own band.

## Raw SQL {#raw-sql}

While [`spatialQuery`](/api/autk-db/classes/AutkDb#spatialquery) and [`buildHeatmap`](/api/autk-db/classes/AutkDb#buildheatmap) cover common spatial analysis patterns, Autark also provides [`rawQuery`](/api/autk-db/classes/AutkDb#rawquery), which gives direct access to DuckDB SQL to run custom queries against the current [workspace](./workspaces.md).

The [`output`](/api/autk-db/interfaces/RawQueryParams#output) parameter controls how the query result is returned. Use `type: 'RETURN_OBJECT'` when you want the selected rows back as plain JavaScript objects. Use `type: 'CREATE_TABLE'` when you want to register the query result as a new table inside the current workspace. In that case, you can also provide `tableName` and optional metadata such as `source` and `tableType`.

<ClientOnly>
  <CodePlayground :code="rawQueryCode" out="console" :auto-run="true" />
</ClientOnly>

#### List of `rawQuery` parameters

<table>
  <thead>
    <tr>
      <th>Option</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>query</code></td>
      <td><code>string</code></td>
      <td>SQL query.</td>
    </tr>
    <tr>
      <td>
        <div style="display:flex; align-items:stretch;">
          <div style="width:120px; display:flex; align-items:center;"><code>output</code></div>
          <div style="width:140px; border-left:1px solid var(--vp-c-divider); padding-left:12px; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <code style="display:inline-block; line-height:1;">type</code>
            <code style="display:inline-block; line-height:1;">tableName</code>
            <code style="display:inline-block; line-height:1;">source</code>
            <code style="display:inline-block; line-height:1;">tableType</code>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
          <code style="display:inline-block; line-height:1;">"CREATE_TABLE" | "RETURN_OBJECT"</code>
          <code style="display:inline-block; line-height:1;">string</code>
          <code style="display:inline-block; line-height:1;">TableSource</code>
          <code style="display:inline-block; line-height:1;">LayerType</code>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <span>Output mode.</span>
          <span>New table name.</span>
          <span>Result table source metadata.</span>
          <span>Result table type.</span>
        </div>
      </td>
    </tr>
  </tbody>
</table>

For region and origin–destination queries, [Named selections and SQL](./named-selections) compiles geographic places/flows into predicates for scalar coordinates or projected geometry columns.

:::warning Raw query limitations
- Queries run against the **current workspace** only.
- Supply **one** SELECT/CTE statement; stacked statements are rejected, even when they would otherwise read data. A trailing terminator is allowed.
- Quoting and statement validation protect construction boundaries; they are **not a sandbox for arbitrary untrusted SQL**. Keep custom SQL expressions and selection-region callbacks trusted.
- [`rawQuery`](/api/autk-db/classes/AutkDb#rawquery) supports `SELECT` and `WITH` queries. Statements such as `INSERT`, `UPDATE`, `DELETE`, `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, and `REPLACE` are rejected.
:::

</div>
