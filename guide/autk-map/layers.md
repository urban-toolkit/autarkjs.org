---
package: autk-map
title: Layers data
---

<script setup>
const physicalLayersCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Financial District"]
  },
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads", "buildings"]
  }
});

const map = new AutkMap(canvas);
await map.init();

for (const layer of db.getLayersMetadata()) {
  const { name, type } = layer;
  const collection = await db.getLayer(name);
  map.loadCollection(name, { collection, type });
}

map.draw();
`;

const physicalLayersGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      { dataRef: 'osm_roads' },
      { dataRef: 'osm_buildings' },
    ],
  },
}`

const physicalLayersPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[ak.Map(layers=[ak.Layer(osm.layer_source(l)) for l in osm.layers])],
)
spec.widget()
`

const vectorLayersCode = `
import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const [neighborhoods, points] = await Promise.all([
  fetch("/data/mnt_neighs_proj.geojson").then((res) => res.json()),
  fetch("/data/mnt_noise_proj.geojson").then((res) => res.json())
]);

map.loadCollection("neighborhoods", {
  collection: neighborhoods,
  type: "polygons"
});

map.loadCollection("points", {
  collection: points,
  type: "points"
});
// Radius in projected units; 120 m keeps events visible at the Manhattan extent.
map.updateRenderInfo("points", { renderInfo: { pointSize: 120 } });
map.draw();

output('<label>Point radius (meters): <input type="range" min="32" max="160" value="120" step="8" /></label>');
mount.querySelector('input').addEventListener('input', event => {
  map.updateRenderInfo('points', { renderInfo: { pointSize: Number(event.target.value) } });
});
`;

const vectorLayersGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs_proj.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:3395',
    },
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_noise_proj.geojson',
      outputTableName: 'points',
      coordinateFormat: 'EPSG:3395',
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods' },
      { dataRef: 'points', pointSize: 120 },
    ],
  },
}`

const vectorLayersPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs_proj.geojson", coordinate_format="EPSG:3395")
points = ak.GeoJSON("points", url="/data/mnt_noise_proj.geojson", coordinate_format="EPSG:3395")

spec = ak.Spec(
    data=[neighborhoods, points],
    views=[
        ak.Map(layers=[
            ak.Layer(neighborhoods),
            ak.Layer(points).style(size=120),
        ])
    ],
)
spec.widget()
`

const rasterLayersCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: "/data/mnt_neighs.geojson",
  outputTableName: "neighborhoods"
});
await db.loadCsv({
  csvFileUrl: "/data/mnt_noise.csv",
  outputTableName: "noise",
  geometryColumns: true,
});
await db.buildHeatmap({
  tableJoinName: "noise",
  outputTableName: "heatmap",
  near: { distance: 500 },
  grid: { rows: 50, columns: 50 },
  groupBy: [{ column: "key", aggregateFn: "count" }]
});
await db.removeLayer("noise");

const map = new AutkMap(canvas);
await map.init();

for (const layer of db.getTablesMetadata()) {
  const { name, type } = layer;
  const collection = await db.getLayer(name);
  const params = type === "raster"
    ? { collection, type, property: "band_1" }
    : { collection, type };

  map.loadCollection(name, params);
}
map.draw();
`;

const rasterLayersGrammar = `{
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
      near: { distance: 500 },
      grid: { rows: 50, columns: 50 },
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods' },
      { dataRef: 'heatmap', getFnv: 'band_1', colorMapInterpolator: 'interpolateInferno' },
    ],
  },
}`

const rasterLayersPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[
        ak.Heatmap(
            source=noise,
            output="heatmap",
            near=ak.Near(distance=500),
            grid=ak.HeatmapGrid(rows=50, columns=50),
            group_by=[ak.count("key")],
        )
    ],
    views=[
        ak.Map(layers=[
            ak.Layer(neighborhoods),
            ak.Layer("heatmap").encode(color=ak.field("band_1", ak.Scale(scheme="inferno"))),
        ])
    ],
)
spec.widget()
`

const buildingPartsCode = `
import { AutkMap } from '@urban-toolkit/autk-map';
import { normalizeBuildingFeature } from '@urban-toolkit/autk-core';

const collection = await fetch('/data/custom_building.geojson').then((r) => r.json());
collection.features = collection.features.map(normalizeBuildingFeature);

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('custom-buildings', { collection, type: 'buildings' });
map.camera.resetCamera([0, 0, 1], [0, 0, 10], [60, -80, 60]);
map.camera.update();
map.draw();
`;

const updateRasterCode = `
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
const props = raster.features[0].properties;
props.band_2 = Array.from(props.band_1, (v) => 400 - v);

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('elevation', { collection: raster, type: 'raster', property: 'band_1' });
map.fitBounds();
map.draw();

output('<button type="button">Switch to inverted heights</button>');
let inverted = false;
const button = mount.querySelector('button');
button.addEventListener('click', () => {
  inverted = !inverted;
  map.updateRaster('elevation', { collection: raster, property: inverted ? 'band_2' : 'band_1' });
  button.textContent = inverted ? 'Switch to original heights' : 'Switch to inverted heights';
});
`;

const meshCode = `
import { AutkMap } from '@urban-toolkit/autk-map';
import { TriangulatorBuildings } from '@urban-toolkit/autk-core';

const [surface, buildings] = await Promise.all([
  fetch('/data/custom_surface.geojson').then((r) => r.json()),
  fetch('/data/custom_building.geojson').then((r) => r.json()),
]);

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('context', { collection: surface, type: 'surface' });

const [geometry, components] = TriangulatorBuildings.buildMesh(buildings, map.layerManager.origin);
map.loadMesh('building-mesh', { geometry, components, type: 'buildings' });
map.camera.resetCamera([0, 0, 1], [0, 0, 10], [60, -80, 70]);
map.camera.update();
map.draw();
`;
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

# Layers data

Layers are the core data units rendered on an Autark map. Each layer pairs a dataset with a rendering type so the WebGPU renderer can interpret its geometry, apply visual rules, and compose multiple datasets in the same scene.

## Layer basics

<ApiTabs>
  <template #js>

```ts
map.loadCollection(layerId, {
  collection,
  type,      // optional for inferred vector layers
  property,  // required for raster layers
});
```

  </template>
  <template #grammar>

```js
{
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods', layerType: 'polygons' },
      { dataRef: 'heatmap', getFnv: 'band_1' },
    ],
  },
}
```

  </template>
  <template #python>

```python
ak.Map(
    layers=[
        ak.Layer(neighborhoods),
        ak.Layer("heatmap").encode(color=ak.field("band_1", ak.Scale(scheme="inferno"))),
    ]
)
```

  </template>
</ApiTabs>

<ApiOnly mode="js">

| Option | Description |
|---|---|
| `layerId` | Unique layer identifier used later to update thematic data, visibility, clicking, hovering, and render state. |
| `params.collection` | Source `FeatureCollection` to load. |
| `params.type` | Optional when geometry can be inferred for vector layers. Physical layers should usually pass `type` explicitly. |
| `params.property` | Required for raster layers so the renderer knows which band to read from each cell. |
| `params.loadConfig` | Optional load-time settings such as `buildingsZeroHeight` or `rgbRange`. |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Description |
|---|---|
| `dataRef` | Name of the table loaded in `data` to draw on the map. |
| `layerType` | Optional override for the inferred layer type. |
| `getFnv` | Property path or raster band name (e.g. `'band_1'`) for thematic coloring. |
| `title` | Display title shown in the map's layer menu and legend. |
| `buildingsZeroHeight` | Optional fallback height flag for building parts without height metadata. |

</ApiOnly>

<ApiOnly mode="python">

| Parameter | Description |
|---|---|
| `source` | Data source object (`ak.GeoJSON`, `ak.CSV`, …) or table name string. |
| `id` | Optional display title for the layer menu and legend. |
| `visible` | Set `visible=False` to load the layer hidden (can be toggled in the layer list). |
| `.encode(...)` | Bind feature attributes or raster bands to visual channels such as `color`. |
| `.style(...)` | Set static visual properties such as `color`, `opacity`, `size`, `width`, or `strokeColor`. |

</ApiOnly>

A few shared rules govern how layers are positioned and stacked.

- **Workspace coordinates** keep every layer in one workspace CRS. Incoming collections in another CRS are reprojected on load.
- **Shared origin** is established by the first loaded collection, camera view, imagery, or terrain (for a packed raster with null geometry, its `bbox` can establish the origin).
- **Raster bounds** use the raster collection's projected `bbox: [minX, minY, maxX, maxY]` as its rendering rectangle.
- **2D draw order** renders tiles first, then `surface`, `parks`, `water`, `roads`, and other 2D layers in load order (buildings render separately in 3D).

<ApiOnly mode="js">

Loading layers does not move the camera automatically; call `map.fitBounds()` to frame the first collection or `map.setView({ center, zoom })`. Use `map.setLayerOrder(ids)` to restack 2D layers.

</ApiOnly>

## Physical layers

Physical layers are specialized layer types for urban map context. They cover polygonal `surface` (ground or land cover), `parks` (green areas), and `water` (water bodies), polyline `roads` (street networks), and 3D extruded `buildings` (polygonal components or `GeometryCollection` footprints).

<ClientOnly>
  <CodePlayground :code="physicalLayersCode" :grammar-spec="physicalLayersGrammar" :python-code="physicalLayersPython" out="dom" :auto-run="false" />
</ClientOnly>

:::tip Physical layers are not limited to OSM
Physical layers build urban map context, but they are not restricted to OpenStreetMap data. You can load your own GeoJSON files as `surface`, `parks`, `water`, `roads`, or `buildings` whenever the data matches those categories.
:::

### Building geometry and parts

One logical building is represented by **one feature** whose canonical geometry is a `GeometryCollection`. Coordinates live only in `geometry.geometries`; `properties.parts` stores attributes, not duplicate coordinates, with each part's `geometryIndex` identifying its component geometry.

<ClientOnly>
  <CodePlayground :code="buildingPartsCode" out="dom" :auto-run="false" />
</ClientOnly>

Common building attributes are inherited by parts, while part-specific height or level tags override them. Parts without height metadata are skipped by default unless `buildingsZeroHeight: true` is enabled (`loadConfig` in `autark` or on a `layerRefs` entry in `autk-grammar`). [`normalizeBuildingFeature()`](/api/autk-core/functions/normalizeBuildingFeature) also wraps a single polygon in a `GeometryCollection` without unioning footprints or cloning coordinates. Each part must carry a valid `geometryIndex`; duplicate or out-of-range indices and nested geometry collections are rejected.

<ApiOnly mode="grammar">

To render each retained OSM building element separately instead of consolidated building features, set `osmElements: true` on the `map.layerRefs` entry.

</ApiOnly>

For per-layer line widths, point radii, opacity, and borders, see [Layer render state](./styling#layer-render-state).

## Vector layers

Vector layers are generic layer types for custom GeoJSON data, mapping directly to the three geometry families: `points` (`Point` or `MultiPoint`), `polylines` (`LineString` or `MultiLineString`), and `polygons` (`Polygon` or `MultiPolygon`).

<ClientOnly>
  <CodePlayground :code="vectorLayersCode" :grammar-spec="vectorLayersGrammar" :python-code="vectorLayersPython" out="dom" :auto-run="false" />
</ClientOnly>

:::tip Automatic inference
When a layer type is omitted, Autark infers `points`, `polylines`, or `polygons` from the GeoJSON geometry family. Physical types (`roads`, `buildings`, `surface`, `parks`, `water`) are not inferred automatically; pass them explicitly when needed.
:::

## Raster layers

Raster layers render gridded data such as heatmaps or GeoTIFF elevation and temperature surfaces. Each raster layer specifies which band (`band_1`, `band_2`, …) to display.

<ClientOnly>
  <CodePlayground :code="rasterLayersCode" :grammar-spec="rasterLayersGrammar" :python-code="rasterLayersPython" out="dom" :auto-run="false" />
</ClientOnly>

### Updating band values

[`updateRaster()`](/api/autk-map/classes/AutkMap#updateraster) swaps the displayed values of an existing raster layer without removing it, keeping the same extent and grid resolution.

<ClientOnly>
  <CodePlayground :code="updateRasterCode" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

The property path must resolve to a flat numeric array on `collection.features[0].properties`. The color domain is recomputed using the layer's current color-map configuration, and an optional `transferFunction` controls opacity (see [`UpdateRasterParams`](/api/autk-map/interfaces/UpdateRasterParams)). Remove and reload the layer if its grid dimensions change.

</ApiOnly>

### RGB band values

Satellite and aerial imagery stores red, green, and blue in separate bands. Pass all three band names instead of one to render true-color RGB without applying a scalar color scale.

<ApiTabs>
  <template #js>

```ts
map.loadCollection('imagery', {
  collection,
  type: 'raster',
  property: ['band_1', 'band_2', 'band_3'],
  loadConfig: { rgbRange: [0, 3000] }, // optional: values mapped to 0 and 255
});
```

  </template>
</ApiTabs>

<ApiOnly :mode="['grammar', 'python']">

:::info Multi-band RGB support
[Python preview](/pyautark/#preview-examples) · The preview supports RGB bands and categorical color decoding. See the [Lisbon raster example](https://github.com/urban-toolkit/pyautark/blob/9261e2052e88743be2fe176fb385e203a43da1b5/examples/python/lisbon_raster.py) for `rgb_bands` and `rgb_palette`.
:::

</ApiOnly>

Values already in 0–255 are shown unchanged; reflectance or 0–1 data can be stretched with `rgbRange`. Non-finite pixels stay transparent, and switching to RGB suppresses the scalar legend and color palette. For color-coded categorical GeoTIFFs, see [Thematic data](./thematic#custom-palettes).

## 3D mesh layers

[`loadMesh()`](/api/autk-map/classes/AutkMap#loadmesh) bypasses GeoJSON triangulation when you already have triangle buffers (`type: 'buildings'` only). Load a context collection first to establish the shared origin, and supply XY coordinates relative to `map.layerManager.origin`.

<ClientOnly>
  <CodePlayground :code="meshCode" out="dom" :auto-run="false" />
</ClientOnly>

Custom mesh generators supply [`LayerGeometry`](/api/autk-core/interfaces/LayerGeometry) position/index buffers and [`LayerComponent`](/api/autk-core/interfaces/LayerComponent) vertex/triangle counts and feature metadata in rendering order. Calling `loadMesh()` before the map origin is initialized throws an error.

</div>
