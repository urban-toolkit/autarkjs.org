---
package: autk-db
title: Workspaces
---

<script setup>
const crsCode = `
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();

await db.setWorkspace('geographic', {
  crs: 'EPSG:4326',
  precisionGrid: 1e-7,
});

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
  sourceCrs: 'EPSG:4326',
});

const fc = await db.getLayer('neighborhoods');
console.log('[geographic] neighborhoods: ' + fc.features.length + ' features');
console.log(fc.features.slice(0, 3).map((f) => f.properties));
`

const crsGrammar = `{
  workspaces: [
    { name: 'geographic', coordinateFormat: 'EPSG:4326', precisionGrid: 1e-7 },
  ],
  data: [
    {
      type: 'geojson',
      outputTableName: 'neighborhoods',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      coordinateFormat: 'EPSG:4326',
      workspace: 'geographic',
    },
  ],
}`

const crsPython = `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
    workspace="geographic",
)

spec = ak.Spec(
    data=[neighborhoods],
    views=[ak.Map(workspace="geographic", layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const switchWorkspaceCode = `
import { AutkDb } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();

await db.setWorkspace('scenario-a');
await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'area',
});

await db.setWorkspace('scenario-b');
await db.loadGeojson({
  geojsonFileUrl: '/data/district.geojson',
  sourceCrs: 'EPSG:3395',
  outputTableName: 'area',
});

for (const ws of ['scenario-a', 'scenario-b']) {
  await db.setWorkspace(ws);
  const fc = await db.getLayer('area');
  console.log('[' + ws + '] area: ' + fc.features.length + ' features');
  console.log(fc.features.slice(0, 3).map((f) => f.properties));
}
`

const switchWorkspaceGrammar = `{
  data: [
    {
      type: 'geojson',
      outputTableName: 'area',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      coordinateFormat: 'EPSG:4326',
      workspace: 'scenario-a',
    },
    {
      type: 'geojson',
      outputTableName: 'area',
      geojsonFileUrl: '/data/district.geojson',
      coordinateFormat: 'EPSG:3395',
      workspace: 'scenario-b',
    },
  ],
}`

const switchWorkspacePython = `import pyautark as ak

area_a = ak.GeoJSON("area", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326", workspace="scenario-a")
area_b = ak.GeoJSON("area", url="/data/district.geojson", coordinate_format="EPSG:3395", workspace="scenario-b")

spec = ak.Spec(
    data=[area_a, area_b],
    views=[
        ak.Map(workspace="scenario-a", layers=[ak.Layer(area_a)]),
        ak.Map(workspace="scenario-b", layers=[ak.Layer(area_b)]),
    ],
    layout=ak.Layout(type="horizontal"),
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
  width: 35%;
}
</style>

<div class="package-page">

# Workspaces

A workspace is an isolated DuckDB schema with its own table namespace, spatial extent, and clipping layer. Tables created in one workspace are not visible in another, which is useful in multi-panel applications where each panel operates on a different dataset or geographic area without name conflicts or cross-clipping.

The default workspace is `"autk"` and is created automatically.

## Coordinate systems

Every Autark workspace uses two coordinate concepts. The **workspace CRS** is the projected coordinate reference system where tables are stored and spatial operations run, defaulting to [`EPSG:3395`](/api/autk-db/variables/DEFAULT_WORKSPACE_CRS) (World Mercator, meters). The **source CRS** describes the incoming coordinates of a dataset, defaulting to `EPSG:4326` (longitude and latitude), so Autark transforms data into the workspace CRS on load.

The default workspace also uses a `0.01` precision grid in its CRS units. Vector imports, updates, and spatial results are normalized to that grid, so byte-identical coordinate round trips and polygon ring order are not guaranteed.

<ClientOnly>
  <CodePlayground :code="crsCode" :grammar-spec="crsGrammar" :python-code="crsPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Set `crs` and a positive `precisionGrid` together while the workspace is empty; Autark refuses to change either setting after tables are loaded. Inspect the active settings with `db.getWorkspaceConfiguration()`. Any horizontal CRS known to [Proj4js](https://github.com/proj4js/proj4js) works, and custom definitions can be registered beforehand with `registerCrs()` from `@urban-toolkit/autk-core`.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, both workspace and source coordinate systems use `coordinateFormat`. Each entry in `workspaces` requires both `coordinateFormat` and a positive `precisionGrid` (omit `name` to configure the default `"autk"` workspace).

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, pass `coordinate_format` on `ak.GeoJSON`, `ak.CSV`, `ak.JSON`, or `ak.GeoTIFF` sources when the input is not in `EPSG:4326`. `ak.GeoJSON.from_geopandas()` reprojects geometries to `EPSG:4326` automatically before serializing the spec.

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · The playground names a workspace and sets the input CRS. Its storage CRS remains EPSG:3395. In the preview, add `workspaces=[ak.Workspace("EPSG:4326", 1e-7, name="geographic")]` to `ak.Spec` to match the JavaScript storage CRS and precision grid. Grid units here are degrees.
:::

</ApiOnly>

Reprojection is horizontal only and does not densify geometry, resample rasters, or convert vertical datums. Terrain works in projected, linear coordinates, so a geographic workspace cannot display it.

## Switching workspaces

Each workspace keeps its own table namespace, so two workspaces can hold tables with the exact same name (`area` below) without colliding or clipping one another.

<ClientOnly>
  <CodePlayground :code="switchWorkspaceCode" :grammar-spec="switchWorkspaceGrammar" :python-code="switchWorkspacePython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

If the named workspace does not exist, `setWorkspace()` creates it automatically. Calls such as [`getTablesMetadata()`](/api/autk-db/classes/AutkDb#gettablesmetadata) always inspect only the active workspace.

| Method | Parameters | Returns |
|---|---|---|
| [`setWorkspace(name, config?)`](/api/autk-db/classes/AutkDb#setworkspace) | `name: string`, `{ crs?, precisionGrid? }` | `Promise<void>` |
| [`getWorkspaces()`](/api/autk-db/classes/AutkDb#getworkspaces) | none | `string[]` of registered workspace names. |
| [`getCurrentWorkspace()`](/api/autk-db/classes/AutkDb#getcurrentworkspace) | none | Name of the active workspace. |
| [`getWorkspaceConfiguration()`](/api/autk-db/classes/AutkDb#getworkspaceconfiguration) | none | Active `{ crs, precisionGrid }` settings. |

</ApiOnly>

<ApiOnly mode="grammar">

Assign `workspace` on each data source, compute pass, map, or plot to isolate extents and table names.

| Option | Type | Description |
|---|---|---|
| `workspaces[].name` | `string` | Workspace name (omit to configure the default `"autk"` workspace). |
| `workspaces[].coordinateFormat` | `string` | Required EPSG string for the workspace CRS (e.g. `'EPSG:3857'`). |
| `workspaces[].precisionGrid` | `number` | Required positive coordinate rounding grid in workspace CRS units. |

</ApiOnly>

<ApiOnly mode="python">

Pass `workspace="name"` on sources, transforms, maps, and plots so independent areas never clip each other.

</ApiOnly>

## Bounding box and clipping

In addition to storing tables, each workspace keeps a spatial bounding box and an optional clipping layer that constrain newly loaded geometry tables.

The workspace bounding box is initialized from the **first geometry-bearing table** loaded into the workspace and is not replaced automatically by later loads. When a new geometry table is loaded, Autark first filters it against this bounding box, removing features that fall completely outside the workspace extent.

The workspace clipping layer is initialized from the **first polygonal table** loaded into the workspace (such as `surface`, `parks`, `water`, `buildings`, or `polygons`). When a clipping layer exists, newly loaded geometry tables are constrained against its geometry in two ordered steps.

1. **Bounding-box filtering** removes features outside the workspace extent.
2. **Clipping-layer cropping** constrains remaining features to the clipping polygon.

The second step depends on the table type. Polygon and line layers may be cropped with a geometric intersection, whereas `points`, `buildings`, and `raster` tables are filtered by intersection without cutting geometries.

When OSM data is loaded first, its bounding box and mandatory `surface` mask automatically define the workspace extent and clipping layer, even when `surface` is not requested as a public layer. If no OSM data is loaded, the first loaded GeoJSON layer provides the workspace bounding box, and if it is polygonal, its geometry serves as the clipping layer for subsequent loads.

:::tip When to use workspaces
If your application has a single dataset, you do not need extra workspaces. The default `"autk"` workspace is sufficient.
:::

</div>
