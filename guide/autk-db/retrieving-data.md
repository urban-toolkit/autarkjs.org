---
package: autk-db
title: Retrieving data
---

<script setup>
const getTableRowsCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadJson({
  jsonFileUrl: '/data/events.json',
  outputTableName: 'events',
});

const rows = await db.getTable('events');
console.log('events: ' + rows.length + ' rows');
console.log(rows.slice(0, 3));
`

const getTableRowsGrammar = `{
  data: [
    {
      type: 'json',
      jsonFileUrl: '/data/events.json',
      outputTableName: 'events',
    },
  ],
}`

const getTableRowsPython = `import pyautark as ak

events = ak.JSON("events", url="/data/events.json")
spec = ak.Spec(
    data=[events],
    views=[ak.Table(source=events, columns=["name", "category"])],
)
spec.widget()
`

const getLayerCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const geojson = await db.getLayer('neighborhoods');
console.log('neighborhoods: ' + geojson.features.length + ' features');
console.log(geojson.features.slice(0, 3).map((f) => f.properties));
`

const getLayerGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
}`

const getLayerPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
spec = ak.Spec(
    data=[neighborhoods],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const getRasterCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeoTiff({
  geotiffFileUrl: '/data/temperature.tif',
  outputTableName: 'temperature',
});

const raster = await db.getRaster('temperature');
console.log('temperature: ' + raster.features.length + ' features');
console.log(raster.features.slice(0, 3).map((f) => f.properties));
`

const getRasterGrammar = `{
  data: [
    {
      type: 'geotiff',
      geotiffFileUrl: '/data/temperature.tif',
      outputTableName: 'temperature',
      coordinateFormat: 'EPSG:4326',
    },
  ],
}`

const getRasterPython = `import pyautark as ak

temperature = ak.GeoTIFF("temperature", url="/data/temperature.tif", coordinate_format="EPSG:4326")
spec = ak.Spec(
    data=[temperature],
    views=[ak.Map(layers=[ak.Layer(temperature)])],
)
spec.widget()
`

const rasterMapCode = `
import { AutkDb } from '@urban-toolkit/autk-db';
import { AutkMap } from '@urban-toolkit/autk-map';

const db = new AutkDb();
await db.init();
await db.loadGeoTiff({
  geotiffFileUrl: '/data/niteroi-elevation.tif',
  sourceCrs: 'EPSG:3395',
  outputTableName: 'elevation',
});
const raster = await db.getRaster('elevation');
const map = new AutkMap(canvas);
await map.init();
// A vector extent establishes the shared origin for the null-geometry raster.
const [west, south, east, north] = raster.bbox;
map.loadCollection('extent', {
  collection: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [[[west, south], [east, south], [east, north], [west, north], [west, south]]],
      },
    }],
  },
});
map.updateRenderInfo('extent', { isSkip: true });
map.camera.resetCamera([0, 1, 0], [0, 0, 0], [0, 0, 14000]);
map.camera.update();
map.loadCollection('elevation', {
  collection: raster,
  type: 'raster',
  property: 'band_1',
});
map.draw();
`

const getLayerBboxCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const bbox = await db.getBoundingBoxFromLayer('neighborhoods');
console.log(bbox);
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

# Retrieving data

Once data is loaded or analyzed in DuckDB, you can inspect metadata, read tabular rows, export vector layers as GeoJSON, export compact raster tables, and query layer bounding boxes.

Every dataset in Autark is stored as a DuckDB **table**. A **vector layer** is a table that holds vector geometries (points, lines, or polygons) and can be exported as a GeoJSON `FeatureCollection` for map rendering. A **raster table** holds pixel-based grid data (such as a GeoTIFF or heatmap) and exports as a packed raster collection instead. Plain tables (such as non-spatial CSV or JSON) contain attribute rows only.

<ApiOnly mode="grammar">

:::info Declarative data flow
In `autk-grammar`, you do not manually call getter methods to pass tables to maps or plots. Reference tables by `dataRef` in `map.layerRefs` or `plot`, or read `await grammar.data.<tableName>` from JavaScript when you need the exported GeoJSON directly.
:::

</ApiOnly>

<ApiOnly mode="python">

:::info Declarative data flow
In `pyautark`, pass a data source object (or its table name string) directly to `ak.Layer(...)` or plot builders. You do not need to manually export tables from DuckDB.
:::

</ApiOnly>

## Tables

Every dataset loaded into a [workspace](./workspaces.md) is registered as a DuckDB table. You can inspect its schema metadata (`name`, `columns`, `source`, and `type`) or read all rows as plain objects. OSM tables report one of the five standard theme types (`surface`, `parks`, `water`, `roads`, or `buildings`), custom vector tables report `points`, `polylines`, or `polygons`, and GeoTIFF or heatmap tables report `raster`.

<ClientOnly>
  <CodePlayground :code="getTableRowsCode" :grammar-spec="getTableRowsGrammar" :python-code="getTableRowsPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

| Method | Parameters | Returns |
|---|---|---|
| [`getTablesMetadata()`](/api/autk-db/classes/AutkDb#gettablesmetadata) | none | Metadata array (`name`, `columns`, `source`, `type`) for all workspace tables. |
| [`getTable(tableName)`](/api/autk-db/classes/AutkDb#gettable) | `tableName: string` | `Record<string, unknown>[]` of plain row objects. |

</ApiOnly>

## Vector layers

Vector layers are DuckDB tables with a renderable geometry column that can be exported as a GeoJSON `FeatureCollection`. Each exported collection includes a `bbox` resolved from the workspace bounds (or from the layer geometry itself).

<ClientOnly>
  <CodePlayground :code="getLayerCode" :grammar-spec="getLayerGrammar" :python-code="getLayerPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

| Method | Parameters | Returns |
|---|---|---|
| [`getLayersMetadata()`](/api/autk-db/classes/AutkDb#getlayersmetadata) | none | Metadata array for exportable vector tables. |
| [`getLayer(layerTableName, options?)`](/api/autk-db/classes/AutkDb#getlayer) | `layerTableName: string`, `{ osmElements?: boolean }` | GeoJSON `FeatureCollection` with `bbox`. |

</ApiOnly>

:::warning Vector tables only
Calling [`getLayer()`](/api/autk-db/classes/AutkDb#getlayer) on a non-vector table throws an error. Use [`getLayersMetadata()`](/api/autk-db/classes/AutkDb#getlayersmetadata) to inspect available vector tables, and [`getRaster()`](#raster-tables) for raster tables.
:::

<ApiOnly mode="js">

Because `getLayer()` returns `FeatureCollection<Geometry | null>` (compact raster features intentionally have `geometry: null`), narrow unknown collections with `isVectorFeatureCollection()` before passing them to a vector-only consumer.

```ts
import { isVectorFeatureCollection } from '@urban-toolkit/autk-db';
const collection = await db.getLayer('neighborhoods');
if (!isVectorFeatureCollection(collection)) throw new Error('Expected vector geometry');
```

### Exporting individual OSM elements

By default, OSM buildings are consolidated into one feature per building, with parts stored in a `GeometryCollection`. Pass `{ osmElements: true }` when an analysis needs one feature per retained OSM element instead (`Feature.id` is `'way/...'` or `'relation/...'`, with source tags, `osm_type`, `osm_id`, and `building_id`).

```ts
const buildings = await db.getLayer('table_osm_buildings', { osmElements: true });
```

Each element keeps its own component geometry, so touching building ways export separately while sharing a `building_id`. This mode requires intact OSM provenance; calling `updateTable()` invalidates it for that layer until the OSM data is reloaded.

</ApiOnly>

## Raster tables

Raster tables store pixel-based GeoTIFF or heatmap grids in DuckDB and export as a packed raster `FeatureCollection` containing band metadata and cell values.

<ClientOnly>
  <CodePlayground :code="getRasterCode" :grammar-spec="getRasterGrammar" :python-code="getRasterPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

| Method | Parameters | Returns |
|---|---|---|
| [`getRastersMetadata()`](/api/autk-db/classes/AutkDb#getrastersmetadata) | none | Metadata array for exportable raster tables. |
| [`getRaster(tableName)`](/api/autk-db/classes/AutkDb#getraster) | `tableName: string` | Packed raster `FeatureCollection`. |

</ApiOnly>

Pass the exported raster collection to `autk-map` with `loadCollection()`, selecting `type: 'raster'` and a band property. To swap the displayed band later, see [Updating band values](/autk-map/layers#updating-band-values).

<ClientOnly>
  <CodePlayground :code="rasterMapCode" out="dom" :auto-run="false" />
</ClientOnly>

## Bounding boxes

Bounding boxes are useful for camera framing, clipping rasters, and defining grid extents. [`getBoundingBoxFromLayer(tableName)`](/api/autk-db/classes/AutkDb#getboundingboxfromlayer) computes `{ minLon, minLat, maxLon, maxLat }` from the geometry of a renderable table in the current workspace coordinate system.

<ClientOnly>
  <CodePlayground :code="getLayerBboxCode" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

| Method | Parameters | Returns |
|---|---|---|
| [`getBoundingBoxFromLayer(tableName)`](/api/autk-db/classes/AutkDb#getboundingboxfromlayer) | `tableName: string` | `BoundingBox` (`minLon`, `minLat`, `maxLon`, `maxLat`) in workspace CRS units. |

</ApiOnly>

:::warning Missing or non-geometric layers
[`getBoundingBoxFromLayer()`](/api/autk-db/classes/AutkDb#getboundingboxfromlayer) throws an error if the database is not initialized, the table is missing, or the table has no geometry column.
:::

</div>
