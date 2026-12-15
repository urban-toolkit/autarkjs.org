---
package: autk-db
title: Loading data
---

<script setup>
const loadPbfCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  outputTableName: 'osm',
  pbfFileUrl: '/data/lower_mnt.osm.pbf',
  queryArea: {
    geocodeArea: 'New York',
    areas: ['Financial District'],
  },
  autoLoadLayers: {
    layers: ['surface', 'parks', 'water', 'roads', 'buildings'],
  },
});

for (const { name } of db.getLayersMetadata()) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const tagSetsCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  outputTableName: 'osm',
  pbfFileUrl: '/data/lower_mnt.osm.pbf',
  queryArea: { bbox: [-74.019, 40.700, -74.003, 40.714] },
  autoLoadLayers: { layers: [] },
  tagSets: [
    { name: 'cafes', type: 'points', tags: [{ key: 'amenity', value: 'cafe' }] },
    { name: 'schools', type: 'polygons', tags: [{ key: 'amenity', value: 'school' }] },
  ],
});

for (const { name } of db.getLayersMetadata()) {
  const table = await db.getLayer(name);
  console.log(name + ': ' + table.features.length + ' features');
  console.log(table.features.slice(0, 3).map((f) => f.properties));
}
`

const loadGeojsonCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const table = await db.getLayer('neighborhoods');
console.log('neighborhoods: ' + table.features.length + ' features');
console.log(table.features.slice(0, 3).map((f) => f.properties));
`

const loadCsvCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
  geometryColumns: true,
});

const table = await db.getLayer('noise');
console.log('noise: ' + table.features.length + ' features');
console.log(table.features.slice(0, 3).map((f) => f.properties));
`

const loadWktCsvCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadCsv({
  csvFileUrl: '/data/parcels.csv',
  outputTableName: 'parcels',
  geometryColumns: { wktColumnName: 'shape' },
  sourceCrs: 'EPSG:3395',
});

const table = await db.getLayer('parcels');
console.log('parcels: ' + table.features.length + ' features');
console.log(table.features.slice(0, 3).map((f) => f.properties));
`

const loadGeoTiffCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeoTiff({
  geotiffFileUrl: '/data/temperature.tif',
  outputTableName: 'temperature',
  sourceCrs: 'EPSG:4326',
});

const table = await db.getRaster('temperature');
console.log('temperature: ' + table.features.length + ' features');
console.log(table.features.slice(0, 3).map((f) => f.properties));
`
const loadJsonCode = `
import { AutkDb } from '@urban-toolkit/autk-db';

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
const loadPbfGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: {
        geocodeArea: 'New York',
        areas: ['Financial District'],
      },
      autoLoadLayers: {
        layers: ['surface', 'parks', 'water', 'roads', 'buildings'],
      },
    },
  ],
}`

const loadPbfPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[ak.Map(layers=[ak.Layer("osm_surface"), ak.Layer("osm_parks"), ak.Layer("osm_water")])],
)
spec.widget()
`

const loadJsonGrammar = `{
  data: [
    {
      type: 'json',
      jsonFileUrl: '/data/events.json',
      outputTableName: 'events',
    },
  ],
}`

const loadJsonPython = `import pyautark as ak

events = ak.JSON("events", url="/data/events.json")
spec = ak.Spec(
    data=[events],
    views=[ak.Table(source=events, columns=["name", "category"])],
)
spec.widget()
`

const loadGeojsonGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
}`

const loadGeojsonPython = `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/data/mnt_neighs.geojson",
    coordinate_format="EPSG:4326",
)
spec = ak.Spec(
    data=[neighborhoods],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const loadGeoTiffGrammar = `{
  data: [
    {
      type: 'geotiff',
      geotiffFileUrl: '/data/temperature.tif',
      outputTableName: 'temperature',
      coordinateFormat: 'EPSG:4326',
    },
  ],
}`

const loadGeoTiffPython = `import pyautark as ak

temperature = ak.GeoTIFF(
    "temperature",
    url="/data/temperature.tif",
    coordinate_format="EPSG:4326",
)
spec = ak.Spec(
    data=[temperature],
    views=[ak.Map(layers=[ak.Layer(temperature)])],
)
spec.widget()
`

const loadCsvGrammar = `{
  data: [
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
  ],
}`

const loadCsvPython = `import pyautark as ak

noise = ak.CSV(
    "noise",
    url="/data/mnt_noise.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)
spec = ak.Spec(
    data=[noise],
    views=[ak.Map(layers=[ak.Layer(noise)])],
)
spec.widget()
`

const loadWktCsvGrammar = `{
  data: [
    {
      type: 'csv',
      csvFileUrl: '/data/parcels.csv',
      outputTableName: 'parcels',
      geometryColumns: {
        wktColumnName: 'shape',
        coordinateFormat: 'EPSG:3395',
      },
    },
  ],
}`

const loadWktCsvPython = `import pyautark as ak

parcels = ak.CSV(
    "parcels",
    url="/data/parcels.csv",
    geometry=ak.wkt("shape", coordinate_format="EPSG:3395"),
)
spec = ak.Spec(
    data=[parcels],
    views=[ak.Map(layers=[ak.Layer(parcels)])],
)
spec.widget()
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

# Loading data

Autark loads data from multiple formats and sources into named DuckDB tables. Table names **must be unique** because they identify tables in queries, joins, updates, and views.

<ApiOnly mode="js">

When a loading method is called on `AutkDb`, it ingests data into DuckDB and returns the created table metadata. To read the stored records or geometries, use one of the [retrieving data](./retrieving-data.md) methods.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, loaders are declared as entries in the spec's `data` array and executed automatically when the spec renders. Each entry creates one or more named DuckDB tables referenced by downstream transforms and views.

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, loaders are declared with `ak.OSM`, `ak.JSON`, `ak.GeoJSON`, `ak.GeoTIFF`, and `ak.CSV` inside `ak.Spec(data=[...])`. You can pass remote URLs, local paths served by your app, or inline Python data structures (including pandas and GeoPandas objects).

</ApiOnly>

## OpenStreetMap

Autark loads OpenStreetMap (OSM) data into DuckDB tables from static `.osm.pbf` extracts obtained from services such as [Geofabrik](https://download.geofabrik.de/) and [SliceOSM](https://slice.openstreetmap.us/). Each requested layer is stored in a table named `{table}_{layer}` using the five standard OSM themes (`buildings`, `roads`, `surface`, `parks`, and `water`). The `surface` layer is always built as the workspace clipping mask, even when omitted from the layer list.

<ApiOnly mode="js">

With `db.loadOsm()`, provide `pbfFileUrl`, `queryArea` (either `{ geocodeArea, areas }` using exact OSM boundary relation names, or `{ bbox: [west, south, east, north] }` in `EPSG:4326`), `autoLoadLayers: { layers }`, and an optional `outputTableName` (defaults to `table_osm`). Pass `sourceCrs` at the top level when the extract is not in `EPSG:4326`.

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'osm' }`, provide `pbfFileUrl`, `queryArea` (either `{ geocodeArea, areas }` or `{ bbox: [west, south, east, north] }` in `EPSG:4326`), `autoLoadLayers: { layers }`, and `outputTableName`. When the extract uses a CRS other than `EPSG:4326`, set `coordinateFormat` inside `autoLoadLayers`.

</ApiOnly>

<ApiOnly mode="python">

With `ak.OSM()`, pass the base table `name`, `pbf_file_url`, `layers`, and either a named region (`area`, with optional `geocode_area` defaulting to `area` and optional `areas` defaulting to `[area]`) or `bbox=(west, south, east, north)` in `EPSG:4326`. Use `osm.layer_source("buildings")` or `"{name}_{layer}"` to reference a generated layer table.

</ApiOnly>

<ClientOnly>
  <CodePlayground :code="loadPbfCode" :grammar-spec="loadPbfGrammar" :python-code="loadPbfPython" out="console" :auto-run="false" />
</ClientOnly>

### Sources and performance

Autark can also query the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) directly when no PBF URL is provided. However, public Overpass servers enforce very low request limits and frequently throttle or reject queries, which complicates reliable loading. For reproducible work, prefer static `.osm.pbf` extracts (or point [`overpassEndpoint`](/api/autk-db/type-aliases/LoadOsmParams#overpassendpoint) to a self-hosted or commercial instance in `autark`).

The `.pbf` loader runs entirely in the browser with no API limits, scanning the extract in three stages to locate the requested regions, compute their bounding box, and collect matching features. For very large extracts, crop the file beforehand with [Osmium](https://osmcode.org/osmium-tool/) (`osmium extract --strategy=smart -b <minLon>,<minLat>,<maxLon>,<maxLat> <input.osm.pbf> -o <output.osm.pbf>`).

### Surface clipping

Vector layers are constrained against the mandatory `surface` mask, including on bounding-box loads. Linear and polygonal features such as roads, parks, and water are clipped to that surface, so bridge and over-water segments outside it may be removed. Building parts are never cut into partial footprints. Parts not fully covered by the surface are discarded, and retained geometry and property indices are updated together.

Make sure your `.osm.pbf` extract covers the full requested boundary and any surrounding coastline, since the loader does not fetch missing geometry. When coastline data is present, the `water` layer can also include surrounding sea context.

### Loading custom OSM tag sets

Custom tag sets extract additional OSM layers beside the five standard themes. Each [`OsmTagSet`](/api/autk-db/type-aliases/OsmTagSet) declares one geometry family (`points`, `polylines`, or `polygons`) and produces `{outputTableName}_{name}_{type}`. Filters inside one set are combined with OR.

<ClientOnly>
  <CodePlayground :code="tagSetsCode" out="console" :auto-run="false" />
</ClientOnly>

With a local PBF extract, the streaming reader selects matching nodes, ways, and multipolygon relations locally, so the file must contain the required objects. Up to eight sets are allowed, each with a unique lowercase name and 1 to 64 filters. Tag layers are clipped to the surface, so a set with no surviving features produces no table.

<ApiOnly mode="grammar">

:::info autk-grammar support
Grammar 5.7.0 accepts `tagSets` only with Overpass. [Grammar PR #53](https://github.com/urban-toolkit/autk-grammar/pull/53) also accepts `pbfFileUrl`.
:::

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Pass `tag_sets=[ak.TagSet("cafes", "points", ["amenity=cafe"])]` to `ak.OSM` for either Overpass or a local PBF. The extract must include the matching nodes.
:::

</ApiOnly>

### Parameters

<ApiOnly mode="js">

| Option | Type | Description |
|---|---|---|
| [`outputTableName`](/api/autk-db/type-aliases/LoadOsmParams#outputtablename) | `string` | Base table name (defaults to `table_osm`). |
| [`queryArea`](/api/autk-db/type-aliases/LoadOsmParams#queryarea) | `{ geocodeArea, areas }` \| `{ bbox }` | Named boundary scope and areas, or WGS84 `[west, south, east, north]`. |
| [`autoLoadLayers`](/api/autk-db/type-aliases/LoadOsmParams#autoloadlayers) | `{ layers: LayerType[] }` | OSM themes to extract (`buildings`, `roads`, `surface`, `parks`, `water`). |
| [`pbfFileUrl`](/api/autk-db/type-aliases/LoadOsmParams#pbffileurl) | `string` | Path or URL to a `.osm.pbf` extract. |
| [`sourceCrs`](/api/autk-db/type-aliases/LoadOsmParams#sourcecrs) | `string` | CRS of the OSM data (defaults to `EPSG:4326`). |
| [`overpassEndpoint`](/api/autk-db/type-aliases/LoadOsmParams#overpassendpoint) | `string` | Alternate Overpass API base URL. |
| [`tagSets`](/api/autk-db/type-aliases/LoadOsmParams#tagsets) | `OsmTagSet[]` | Custom tag-selected layers (up to eight). |
| [`forceRefresh`](/api/autk-db/type-aliases/LoadOsmParams#forcerefresh) | `boolean` | Bypass cached OSM results. |
| [`workspace`](/api/autk-db/type-aliases/LoadOsmParams#workspace) | `string` | Target workspace name. |
| [`onProgress`](/api/autk-db/type-aliases/LoadOsmParams#onprogress) | `function` | Progress callback. |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Type | Description |
|---|---|---|
| `type` | `'osm'` | Source discriminator. |
| `outputTableName` | `string` | Base table name for `{outputTableName}_{layer}` tables. |
| `queryArea` | `{ geocodeArea, areas }` \| `{ bbox }` | Named boundary scope and areas, or WGS84 `[west, south, east, north]`. |
| `autoLoadLayers` | `{ layers: LayerType[], coordinateFormat?: string }` | OSM layers to extract and optional CRS (defaults to `EPSG:4326`). |
| `pbfFileUrl` | `string` | Path or URL to a `.osm.pbf` extract. |
| `tagSets` | `OsmTagSet[]` | Custom tag-selected layers (up to eight). |
| `forceRefresh` | `boolean` | Bypass cached OSM results. |
| `workspace` | `string` | Target workspace name. |
| `after` | `string` | Optional phase ordering relative to other data sources. |

</ApiOnly>

<ApiOnly mode="python">

| Parameter | Type | Description |
|---|---|---|
| `name` | `str` | Base table name for `{name}_{layer}` tables. |
| `layers` | `list[OsmLayer]` | Required OSM layers (`buildings`, `roads`, `surface`, `parks`, `water`). |
| `area` | `str` | Named place or geocode scope (mutually exclusive with `bbox`). |
| `geocode_area` | `str` | Optional override for the geocode scope when `area` differs. |
| `areas` | `list[str]` | Specific boundary names inside `area`. |
| `bbox` | `tuple[float, float, float, float]` | `(west, south, east, north)` in `EPSG:4326` (mutually exclusive with `area`). |
| `pbf_file_url` | `str` | Path or URL to a `.osm.pbf` extract. |
| `source` | `"pbf" \| "overpass"` | Optional explicit source mode (`"pbf"` requires `pbf_file_url`). |
| `workspace` | `str` | Target workspace name. |

</ApiOnly>

:::danger Load OSM first when combining layer sources
If you plan to load OSM and additional layers in the same workspace, you **must load OSM first**. The OSM bounding box and the `surface` layer geometry are used to filter and clip subsequent layers so all data spans the same area (see [Workspaces](/autk-db/workspaces)).
:::

## JSON tables

The JSON loader imports an array of records into DuckDB. Use it for API responses, event lists, or other tabular JSON that is **not** a GeoJSON `FeatureCollection`. Provide either a file URL or inline records, not both.

<ClientOnly>
  <CodePlayground :code="loadJsonCode" :grammar-spec="loadJsonGrammar" :python-code="loadJsonPython" out="console" :auto-run="false" />
</ClientOnly>

Without geometry column mapping, the result is a plain table. With geometry columns (latitude/longitude or WKT), coordinates are transformed into the workspace CRS so the table can also be mapped as a spatial layer. Use [GeoJSON](#geojson) instead when the input already contains GeoJSON features and geometries.

<ApiOnly mode="js">

With [`loadJson()`](/api/autk-db/classes/AutkDb#loadjson), inspect plain tables with `getTable()` and spatial tables with `getLayer()`. Set `geometryColumns: true` for default `Latitude` and `Longitude` columns, `{ latColumnName, longColumnName }` for custom coordinate fields, or `{ wktColumnName }` for WKT text. Pass `sourceCrs` at the top level rather than inside `geometryColumns`.

| Option | Type | Description |
|---|---|---|
| `jsonFileUrl` / `jsonObject` | `string` \| `Record[]` | JSON array URL or in-memory array of records (provide one). |
| `outputTableName` | `string` | Required output table name. |
| `geometryColumns` | `true` \| `object` | Omit for a plain table, `true` for `Latitude`/`Longitude`, or custom lat/long or WKT fields. |
| `sourceCrs` | `string` | Top-level source CRS (defaults to `EPSG:4326`). |
| `workspace` | `string` | Optional destination workspace. |

See [`LoadJsonParams`](/api/autk-db/interfaces/LoadJsonParams) for the full contract.

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'json' }`, set `geometryColumns` to `true`, `{ latColumnName, longColumnName, coordinateFormat? }`, or `{ wktColumnName, coordinateFormat? }`. Notice that `coordinateFormat` lives inside `geometryColumns`.

| Option | Type | Description |
|---|---|---|
| `type` | `'json'` | Source discriminator. |
| `jsonFileUrl` / `jsonObject` | `string` \| `Record[]` | JSON array URL or inline array of records (provide one). |
| `outputTableName` | `string` | Required output table name. |
| `geometryColumns` | `true` \| `object` | Optional geometry mapping and `coordinateFormat` (defaults to `EPSG:4326`). |
| `workspace` | `string` | Optional destination workspace. |
| `after` | `string` | Optional phase ordering relative to other data sources. |

</ApiOnly>

<ApiOnly mode="python">

With `ak.JSON()`, pass `url` or inline `values`, and optionally `geometry=ak.latlng(latitude, longitude, coordinate_format=...)` or `geometry=ak.wkt(column, coordinate_format=...)`.

| Parameter | Type | Description |
|---|---|---|
| `name` | `str` | Output table name. |
| `url` / `values` | `str` \| `list \| dict` | JSON file URL or inline Python list/dict (provide one). |
| `geometry` | `LatLngGeometry` \| `WktGeometry` | Optional geometry mapping created with `ak.latlng()` or `ak.wkt()`. |
| `workspace` | `str` | Optional destination workspace. |

</ApiOnly>

## GeoJSON

The GeoJSON loader imports a GeoJSON `FeatureCollection` from a URL or an in-memory object and stores it as a named spatial layer. Input coordinates default to longitude and latitude (`EPSG:4326`), and the layer geometry type is inferred automatically unless you override it.

<ClientOnly>
  <CodePlayground :code="loadGeojsonCode" :grammar-spec="loadGeojsonGrammar" :python-code="loadGeojsonPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

With [`loadGeojson()`](/api/autk-db/classes/AutkDb#loadgeojson), the only required option beside the source is [`outputTableName`](/api/autk-db/interfaces/LoadGeojsonParams#outputtablename). Pass [`sourceCrs`](/api/autk-db/interfaces/LoadGeojsonParams#sourcecrs) for projected data and [`layerType`](/api/autk-db/interfaces/LoadGeojsonParams#layertype) to override the inferred type.

| Option | Type | Description |
|---|---|---|
| [`geojsonFileUrl`](/api/autk-db/interfaces/LoadGeojsonParams#geojsonfileurl) | `string` | GeoJSON file URL. |
| [`geojsonObject`](/api/autk-db/interfaces/LoadGeojsonParams#geojsonobject) | `FeatureCollection` | In-memory GeoJSON object. |
| [`outputTableName`](/api/autk-db/interfaces/LoadGeojsonParams#outputtablename) | `string` | Output table name. |
| [`sourceCrs`](/api/autk-db/interfaces/LoadGeojsonParams#sourcecrs) | `string` | Source CRS (defaults to `EPSG:4326`). |
| [`layerType`](/api/autk-db/interfaces/LoadGeojsonParams#layertype) | `LayerType` | Override inferred layer type. |
| [`boundingBox`](/api/autk-db/interfaces/LoadGeojsonParams#boundingbox) | `BoundingBox` | Optional clipping bounds. |
| [`workspace`](/api/autk-db/interfaces/LoadGeojsonParams#workspace) | `string` | Workspace name. |

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'geojson' }`, provide `geojsonFileUrl` or `geojsonObject` along with `outputTableName`. Set `coordinateFormat` when the GeoJSON is not in `EPSG:4326`.

| Option | Type | Description |
|---|---|---|
| `type` | `'geojson'` | Source discriminator. |
| `geojsonFileUrl` / `geojsonObject` | `string` \| `FeatureCollection` | GeoJSON URL or inline `FeatureCollection` (provide one). |
| `outputTableName` | `string` | Output table name. |
| `coordinateFormat` | `string` | Source CRS (defaults to `EPSG:4326`). |
| `layerType` | `LayerType` | Override inferred layer type. |
| `boundingBox` | `BoundingBox` | Optional clipping bounds. |
| `workspace` | `string` | Workspace name. |
| `after` | `string` | Optional phase ordering relative to other data sources. |

</ApiOnly>

<ApiOnly mode="python">

With `ak.GeoJSON()`, pass `url` or an inline `values` dict. You can also construct an inline source directly from GeoPandas or pandas without writing intermediate files.

```python
import geopandas as gpd
import osmnx as ox
import pandas as pd
import pyautark as ak

gdf = gpd.read_file("neighborhoods.shp")
neighborhoods = ak.GeoJSON.from_geopandas("neighborhoods", gdf)

G = ox.graph_from_place("Lower Manhattan, New York, USA", network_type="walk")
_, edges = ox.graph_to_gdfs(G)
streets = ak.GeoJSON.from_geopandas("streets", edges)

df = pd.read_csv("trees.csv")
trees = ak.GeoJSON.from_dataframe("trees", df, latitude="lat", longitude="lon")
```

| Parameter | Type | Description |
|---|---|---|
| `name` | `str` | Output table name. |
| `url` / `values` | `str` \| `dict` | GeoJSON URL or inline `FeatureCollection` dict (provide one). |
| `coordinate_format` | `str` | Source CRS (defaults to `EPSG:4326`). |
| `layer_type` | `LayerType` | Override inferred layer type. |
| `workspace` | `str` | Workspace name. |

</ApiOnly>

## GeoTIFF

The GeoTIFF loader imports raster data and stores it as a raster table in DuckDB. Input rasters default to `EPSG:4326`. Rasters larger than one million cells are downsampled by default using bilinear filtering. Lower the cell limit to save browser memory, or raise it to keep detail.

<ClientOnly>
  <CodePlayground :code="loadGeoTiffCode" :grammar-spec="loadGeoTiffGrammar" :python-code="loadGeoTiffPython" out="console" :auto-run="false" />
</ClientOnly>

Valid zero values are preserved when no NoData value is declared. Negative grid-axis directions are supported, while rotated or sheared grids are rejected.

<ApiOnly mode="js">

With [`loadGeoTiff()`](/api/autk-db/classes/AutkDb#loadgeotiff), pass [`sourceCrs`](/api/autk-db/interfaces/LoadGeoTiffParams#sourcecrs) for projected rasters and [`maxRasterCells`](/api/autk-db/interfaces/LoadGeoTiffParams#maxrastercells) or `resampleMethod` to control downsampling. Color-coded RGB GeoTIFFs can also be imported as classes with `categoricalRgb` (one distinct hex color per class name), which matches exact RGB values, uses nearest-neighbor downsampling, and treats unmatched colors as NoData.

| Option | Type | Description |
|---|---|---|
| [`geotiffFileUrl`](/api/autk-db/interfaces/LoadGeoTiffParams#geotifffileurl) | `string` | GeoTIFF file URL. |
| [`geotiffArrayBuffer`](/api/autk-db/interfaces/LoadGeoTiffParams#geotiffarraybuffer) | `ArrayBuffer` | In-memory GeoTIFF data. |
| [`outputTableName`](/api/autk-db/interfaces/LoadGeoTiffParams#outputtablename) | `string` | Output table name. |
| [`sourceCrs`](/api/autk-db/interfaces/LoadGeoTiffParams#sourcecrs) | `string` | Source CRS (defaults to `EPSG:4326`). |
| [`maxRasterCells`](/api/autk-db/interfaces/LoadGeoTiffParams#maxrastercells) | `number` | Cell limit before downsampling (default `1_000_000`). |
| `resampleMethod` | `'bilinear'` \| `'nearest'` | Downsampling filter (default `'bilinear'`). |
| `categoricalRgb` | `Record<string, string>` | Map exact hex colors to category class names. |
| [`workspace`](/api/autk-db/interfaces/LoadGeoTiffParams#workspace) | `string` | Workspace name. |

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'geotiff' }`, provide `geotiffFileUrl` and `outputTableName`, along with `coordinateFormat`, `maxRasterCells`, and `resampleMethod` when needed.

| Option | Type | Description |
|---|---|---|
| `type` | `'geotiff'` | Source discriminator. |
| `geotiffFileUrl` | `string` | GeoTIFF file URL. |
| `outputTableName` | `string` | Output table name. |
| `coordinateFormat` | `string` | Source CRS (defaults to `EPSG:4326`). |
| `maxRasterCells` | `number` | Cell limit before downsampling (default `1_000_000`). |
| `resampleMethod` | `'bilinear'` \| `'nearest'` | Downsampling filter (default `'bilinear'`). |
| `workspace` | `string` | Workspace name. |
| `after` | `string` | Optional phase ordering relative to other data sources. |

</ApiOnly>

<ApiOnly mode="python">

With `ak.GeoTIFF()`, pass `name` and `url`, plus `coordinate_format`, `max_pixels`, and `resample_method` when needed.

| Parameter | Type | Description |
|---|---|---|
| `name` | `str` | Output table name. |
| `url` | `str` | GeoTIFF file URL. |
| `coordinate_format` | `str` | Source CRS (defaults to `EPSG:4326`). |
| `max_pixels` | `int` | Cell limit before downsampling (default `1_000_000`). |
| `resample_method` | `"bilinear"` \| `"nearest"` | Downsampling filter (default `"bilinear"`). |
| `workspace` | `str` | Workspace name. |

</ApiOnly>

## CSV

The CSV loader imports tabular data from a CSV file or an in-memory row matrix into DuckDB. When the CSV includes spatial columns (latitude and longitude or [WKT](https://libgeos.org/specifications/wkt/) geometry), configure geometry column mapping so Autark constructs geometries during import. For tab-separated files, set `delimiter` to `'\t'`.

<ClientOnly>
  <CodePlayground :code="loadCsvCode" :grammar-spec="loadCsvGrammar" :python-code="loadCsvPython" out="console" :auto-run="false" />
</ClientOnly>

The example below imports a projected CSV whose geometries are stored as WKT text in `EPSG:3395`.

<ClientOnly>
  <CodePlayground :code="loadWktCsvCode" :grammar-spec="loadWktCsvGrammar" :python-code="loadWktCsvPython" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

With [`loadCsv()`](/api/autk-db/classes/AutkDb#loadcsv), `geometryColumns: true` expects `Latitude` and `Longitude` columns. For custom column names or WKT, pass `{ latColumnName, longColumnName }` or `{ wktColumnName }`. The coordinate system is a top-level `sourceCrs` option, not part of `geometryColumns`.

| Option | Type | Description |
|---|---|---|
| [`csvFileUrl`](/api/autk-db/interfaces/LoadCsvParams#csvfileurl) | `string` | CSV file URL. |
| [`csvObject`](/api/autk-db/interfaces/LoadCsvParams#csvobject) | `unknown[][]` | In-memory CSV row matrix. |
| [`outputTableName`](/api/autk-db/interfaces/LoadCsvParams#outputtablename) | `string` | Output table name. |
| [`delimiter`](/api/autk-db/interfaces/LoadCsvParams#delimiter) | `string` | Field separator (e.g. `'\t'` for TSV). |
| [`geometryColumns`](/api/autk-db/interfaces/LoadCsvParams#geometrycolumns) | `true` \| `{ latColumnName, longColumnName }` \| `{ wktColumnName }` | Spatial column mapping. |
| `sourceCrs` | `string` | Top-level source CRS (defaults to `EPSG:4326`). |
| [`workspace`](/api/autk-db/interfaces/LoadCsvParams#workspace) | `string` | Workspace name. |

</ApiOnly>

<ApiOnly mode="grammar">

With `{ type: 'csv' }`, `geometryColumns: true` reads `Latitude` and `Longitude` in `EPSG:4326`. For custom column names, WKT, or a projected CRS, pass `{ latColumnName, longColumnName, coordinateFormat? }` or `{ wktColumnName, coordinateFormat? }`.

| Option | Type | Description |
|---|---|---|
| `type` | `'csv'` | Source discriminator. |
| `csvFileUrl` / `csvObject` | `string` \| `unknown[][]` | CSV file URL or inline row matrix (provide one). |
| `outputTableName` | `string` | Output table name. |
| `delimiter` | `string` | Field separator (e.g. `'\t'` for TSV). |
| `geometryColumns` | `true` \| `object` | Spatial column mapping and optional `coordinateFormat` (defaults to `EPSG:4326`). |
| `workspace` | `string` | Workspace name. |
| `after` | `string` | Optional phase ordering relative to other data sources. |

</ApiOnly>

<ApiOnly mode="python">

With `ak.CSV()`, pass `url` or inline `values`, and set `geometry` with `ak.latlng(latitude, longitude, coordinate_format=...)` or `ak.wkt(column, coordinate_format=...)`.

| Parameter | Type | Description |
|---|---|---|
| `name` | `str` | Output table name. |
| `url` / `values` | `str` \| `list[list]` | CSV file URL or inline row matrix (provide one). |
| `delimiter` | `str` | Field separator (e.g. `"\t"` for TSV). |
| `geometry` | `LatLngGeometry` \| `WktGeometry` | Spatial column mapping created with `ak.latlng()` or `ak.wkt()`. |
| `workspace` | `str` | Workspace name. |

</ApiOnly>

</div>
