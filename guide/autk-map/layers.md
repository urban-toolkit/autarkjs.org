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
  geometryColumns: true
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
const buildingPartsCode = `
import { AutkMap } from '@urban-toolkit/autk-map';
import { normalizeBuildingFeature } from '@urban-toolkit/autk-core';

const building = normalizeBuildingFeature({
  type: 'Feature', id: 'building-a',
  geometry: {
    type: 'GeometryCollection',
    geometries: [
      { type: 'Polygon', coordinates: [[[0, 0], [20, 0], [20, 20], [0, 20], [0, 0]]] },
      { type: 'Polygon', coordinates: [[[20, 0], [30, 0], [30, 20], [20, 20], [20, 0]]] },
    ],
  },
  properties: {
    height: 12,
    parts: [{ geometryIndex: 0, height: 30 }, { geometryIndex: 1, height: 12 }],
  },
});
const map = new AutkMap(canvas);
await map.init();
map.loadCollection('custom-buildings', {
  collection: { type: 'FeatureCollection', features: [building] },
  type: 'buildings',
});
// Frame this small, local-coordinate building rather than a city-sized view.
map.camera.resetCamera([0, 0, 1], [0, 0, 10], [60, -80, 60]);
map.camera.update();
map.draw();
console.log('Canonical building', building);
`;

const loadConfigCode = `
import { AutkMap } from '@urban-toolkit/autk-map';

const roads = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', properties: {}, geometry: {
    type: 'LineString', coordinates: [[0, 0], [60, 0], [60, 60]],
  } }],
};
const buildings = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', id: 'missing-height', properties: {}, geometry: {
    type: 'Polygon', coordinates: [[[10, 10], [30, 10], [30, 30], [10, 30], [10, 10]]],
  } }],
};
const map = new AutkMap(canvas);
await map.init();
map.loadCollection('wide-roads', { collection: roads, type: 'roads' });
map.updateRenderInfo('wide-roads', { renderInfo: { polylinesWidth: 8 } });
map.loadCollection('buildings-with-fallback', {
  collection: buildings, type: 'buildings', loadConfig: { buildingsZeroHeight: true },
});
map.camera.resetCamera([0, 0, 1], [0, 0, 0], [100, -120, 120]);
map.camera.update();
map.draw();
output('<label>Road width (meters): <input type="range" min="2" max="16" step="2" value="8" /></label>');
mount.querySelector('input').addEventListener('input', event => {
  map.updateRenderInfo('wide-roads', { renderInfo: { polylinesWidth: Number(event.target.value) } });
});
`;

const updateRasterCode = `
import { AutkDb } from '@urban-toolkit/autk-db';
import { AutkMap } from '@urban-toolkit/autk-map';

const db = new AutkDb();
await db.init();
await db.loadGeoTiff({
  geotiffFileUrl: '/data/niteroi-elevation.tif',
  sourceCrs: 'EPSG:3395', outputTableName: 'elevation',
});
const raster = await db.getRaster('elevation');
// Add a derived band with inverted heights, preserving the same grid.
const props = raster.features[0].properties;
props.band_2 = Array.from(props.band_1, value => 400 - value);
const map = new AutkMap(canvas);
await map.init();
// Establish the origin from a vector extent before loading a null-geometry raster.
const [west, south, east, north] = raster.bbox;
map.loadCollection('extent', { collection: {
  type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: {
    type: 'Polygon', coordinates: [[[west, south], [east, south], [east, north], [west, north], [west, south]]],
  } }],
} });
map.updateRenderInfo('extent', { isSkip: true });
map.camera.resetCamera([0, 1, 0], [0, 0, 0], [0, 0, 14000]);
map.camera.update();
map.loadCollection('raster-view', {
  collection: raster, type: 'raster', property: 'band_1',
});
map.draw();
output('<button type="button">Switch to inverted heights</button>');
let inverted = false;
const button = mount.querySelector('button');
button.addEventListener('click', () => {
  inverted = !inverted;
  map.updateRaster('raster-view', {
    collection: raster, property: inverted ? 'band_2' : 'band_1',
  });
  button.textContent = inverted ? 'Switch to original heights' : 'Switch to inverted heights';
});
`;

const meshCode = `
import { AutkMap } from '@urban-toolkit/autk-map';
import { TriangulatorBuildings } from '@urban-toolkit/autk-core';

const surface = {
  type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: {
    type: 'Polygon', coordinates: [[[-10, -10], [50, -10], [50, 50], [-10, 50], [-10, -10]]],
  } }],
};
const buildings = {
  type: 'FeatureCollection', features: [{ type: 'Feature', id: 'mesh-building', properties: { height: 25 }, geometry: {
    type: 'Polygon', coordinates: [[[0, 0], [30, 0], [30, 30], [0, 30], [0, 0]]],
  } }],
};
const map = new AutkMap(canvas);
await map.init();
map.loadCollection('context', { collection: surface, type: 'surface' });
const [geometry, components] = TriangulatorBuildings.buildMesh(buildings, map.layerManager.origin);
map.loadMesh('building-mesh', { geometry, components, type: 'buildings' });
map.camera.resetCamera([0, 0, 1], [0, 0, 10], [60, -80, 70]);
map.camera.update();
map.draw();
console.log('Mesh chunks', geometry.length, 'Components', components);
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

Layers are the main data units rendered by `autk-map`. Each layer combines a dataset with a rendering type, allowing the map to interpret the input geometry, apply the appropriate visual rules, and compose multiple datasets in the same view. 
## Layer basics

Layers are loaded with `loadCollection()` and then rendered according to the selected type. The basic call has the following shape:

```ts
map.loadCollection(layerId, {
  collection,
  type,      // optional for inferred vector layers
  property,  // required for raster layers
});
```

| Part | Description |
|---|---|
| `layerId` | Unique layer identifier used later to update thematic data, visibility, clicking, hovering, and other rendering properties. |
| `params.collection` | Source `FeatureCollection` to load. |
| `params.type` | Optional when the geometry can be inferred for vector layers. Physical layers should usually pass `type` explicitly. |
| `params.property` | Required for raster layers so the renderer knows which numeric value to read from each cell. |
| `params.loadConfig` | Optional load-time building fallback settings; see [Layer sizing and load-time options](#layer-sizing-and-load-time-options). |

`autk-map` also assumes a few basic rules about how layer data is organized and loaded:

- **Workspace coordinates** — one map draws in one workspace CRS, chosen in the constructor. Pass `sourceCrs` on a collection that is not already in that CRS; without it, coordinates are assumed to be in the workspace CRS and are never guessed (if the first collection has longitude/latitude-like bounds within `±180 × ±90` on a metric workspace, `loadCollection()` logs a console warning suggesting `sourceCrs: 'EPSG:4326'`).
- **Shared origin** — the first loaded collection's geometry, `setView()`, imagery, or terrain establishes the origin used by subsequent layers. For a packed raster with null geometry, its `bbox` can establish the origin, and `map.fitBounds()` frames it afterwards.
- **Raster bounds** — a raster collection's projected `bbox: [minX, minY, maxX, maxY]` defines its rendering rectangle.
- **Camera framing** — loading layers does not move the camera. Call `map.fitBounds()` to frame the first collection, or `map.setView({ center, zoom })`. There is no `map.boundingBox` property; see the [camera controls](./interactions#camera-controls).
- **2D order** — tiles draw first, then `surface`, `parks`, `water`, `roads`, then other 2D layers in load order. Use `setLayerOrder(ids)` to restack them; buildings are drawn separately in 3D. `LayerInfo.zIndex` no longer exists.

## Physical layers

Physical layers are specialized layer types designed for common map components such as streets, buildings, parks, water, and ground surface. They are used to build the map context and are useful when the dataset already represents those physical urban elements. In most cases, physical layers should be loaded with `type` passed explicitly.

| Type | Geometry | Description |
|---|---|---|
| `surface` | Polygon | Ground or land-cover surface |
| `parks` | Polygon | Parks and green areas |
| `water` | Polygon | Water bodies |
| `roads` | Polyline | Road network |
| `buildings` | Polygonal components / `GeometryCollection` | 3D buildings rendered with extrusion |

<ClientOnly>
  <CodePlayground :code="physicalLayersCode" out="dom" :auto-run="true" />
</ClientOnly>

:::tip Physical layers are not limited to OSM
Physical layers are used to build the map context, but they are not restricted to OpenStreetMap data loaded using [autk-db](/autk-db/). You can also load GeoJSON files as `surface`, `parks`, `water`, `roads`, or `buildings` when your own data already matches those physical categories.
:::

### Building geometry and parts

One logical building is represented by **one feature** whose canonical geometry is a `GeometryCollection`. Coordinates live only in `geometry.geometries`; `properties.parts` stores attributes, not duplicate coordinates. Each part's `geometryIndex` identifies the corresponding component geometry.

The example uses projected coordinates in meters, matching the other layers in the map:

<ClientOnly>
  <CodePlayground :code="buildingPartsCode" out="both" :auto-run="false" />
</ClientOnly>

Common building attributes are inherited by parts; part-specific height/level tags override the corresponding common tags. A component without part metadata uses the common attributes.

[`normalizeBuildingFeature()`](/api/autk-core/functions/normalizeBuildingFeature) also wraps a single polygonal or supported ring geometry in a `GeometryCollection`. It does **not** union footprints, repair geometries, clone coordinates, or combine independent features. Each part must carry its `geometryIndex`; positional metadata is no longer inferred and is rejected when it cannot be indexed. Duplicate/out-of-range indices, nested geometry collections, and unsupported geometries are rejected.

### Layer sizing and load-time options

Sizes are render state: use `updateRenderInfo()` after loading. In the example below, the slider changes road width without removing the layer. The building's missing-height fallback remains a [`loadConfig`](/api/autk-map/interfaces/LoadCollectionConfig) option.

<ClientOnly>
  <CodePlayground :code="loadConfigCode" out="dom" :auto-run="false" />
</ClientOnly>

- `updateRenderInfo(id, { renderInfo: { polylinesWidth } })` sets the **full visual width** of `roads`/`polylines` in projected coordinate units. It updates an existing layer without rebuilding geometry; road category widths remain in effect until explicitly overridden.
- `updateRenderInfo(id, { renderInfo: { pointSize } })` sets a point layer's radius in projected coordinate units. This is per layer, so point datasets at different map extents can use different sizes.
- `buildingsZeroHeight: true` gives parts **without height metadata** a random fallback height. It does not replace explicitly zero or invalid heights. For reproducible building heights, provide height/level metadata yourself; missing-height parts are skipped by default.

:::warning Sizing migration from 4.x
`loadConfig.polylinesWidth`, `TriangulatorPoints.setPointSize()` / `getPointSize()`, and `LayerData.pointSize` have been removed. Use per-layer `LayerRenderInfo.polylinesWidth` and `LayerRenderInfo.pointSize` through `updateRenderInfo()` instead. Flat render-state patches are also accepted. There is no `lineWidth` field.
:::

The exported [`DEFAULT_POINT_SIZE`](/api/autk-map/variables/DEFAULT_POINT_SIZE) is a **radius of 64**, and [`DEFAULT_LINE_WIDTH`](/api/autk-map/variables/DEFAULT_LINE_WIDTH) is a **full width of 12** for generic polylines. Sizes are projected-coordinate units, **not pixels**; camera transforms determine their apparent size. Point rendering no longer applies an additional zoom multiplier.

Sizes must be finite positive float32 values. Invalid sizes preserve the previous setting and log a warning. Collection-based lines use butt caps, miter joins limited to four half-widths, and bevel fallback at acute turns; visible and picking passes use the same expansion. Prebuilt triangle meshes loaded through `loadMesh()` cannot be resized this way. The shared centerline utility is [`PolylineBuilder`](/api/autk-core/classes/PolylineBuilder).

## Vector layers

Vector layers are the generic layer types used for custom GeoJSON data. They map directly to the three main geometry families, so they are the right choice when the data is not meant to be interpreted as one of the physical layers. `loadCollection()` is the standard entry point for these collections.

| Type | Geometry |
|---|---|
| `points` | `Point` / `MultiPoint` |
| `polylines` | `LineString` / `MultiLineString` |
| `polygons` | `Polygon` / `MultiPolygon` |

<ClientOnly>
  <CodePlayground :code="vectorLayersCode" out="dom" :auto-run="true" />
</ClientOnly>

:::tip Automatic inference
* When `type` is omitted, `loadCollection()` can infer vector layer types from geometry: `Point` and `MultiPoint` become `points`, `LineString` and `MultiLineString` become `polylines`, and `Polygon` and `MultiPolygon` become `polygons`. 

* Physical types such as `roads`, `buildings`, `surface`, `parks`, and `water` are not inferred automatically. If a collection mixes geometry families, pass `type` explicitly.
:::

## Raster layers

Raster layers represent gridded data such as temperature, density, or any other cell-based surface. In practice, `autk-map` renders a raster layer from a `FeatureCollection` whose cell values are stored in feature properties, together with a property path telling the renderer which band or attribute to read.

| Type | Description |
|---|---|
| `raster` | Grid-based data such as heatmaps or GeoTIFF-derived collections |

Raster layers need a property path that tells the renderer which numeric value to use in each cell. The example below builds a heatmap raster from Manhattan noise events with `autk-db` and renders the result in `autk-map`. GeoTIFF files can also be loaded with `autk-db`. For now, `autk-map` renders raster collections returned by `autk-db`, including heatmaps created with `buildHeatmap()`.

<ClientOnly>
  <CodePlayground :code="rasterLayersCode" out="dom" :auto-run="true" />
</ClientOnly>

### Updating raster values

[`updateRaster()`](/api/autk-map/classes/AutkMap#updateraster) changes the values of an existing raster layer without removing it. Run the example and use the button to switch between real elevation values and a derived inverted-height band, both on the same grid. The original GeoTIFF has one band; the code creates `band_2` in memory.

<ClientOnly>
  <CodePlayground :code="updateRasterCode" out="dom" :auto-run="false" />
</ClientOnly>

The property path must resolve to a flat numeric array on `collection.features[0].properties`. The color domain is recomputed using the layer's current color-map configuration. Use `updateColorMap()` to choose a palette/domain strategy, and `updateRaster()` to refresh the values. An optional `transferFunction` controls opacity; see [`UpdateRasterParams`](/api/autk-map/interfaces/UpdateRasterParams).

Keep the raster's extent and grid resolution unchanged: `updateRaster()` replaces values, not the layer geometry. Remove and reload the layer if its grid changes. Missing/non-raster layers are ignored; invalid payloads are reported in the console.

### True-color RGB rasters

Satellite and aerial imagery stores red, green, and blue in separate bands that should be drawn as they are. Pass the three band paths instead of one:

```ts
map.loadCollection('imagery', {
  collection,
  type: 'raster',
  property: ['band_1', 'band_2', 'band_3'],
  loadConfig: { rgbRange: [0, 3000] }, // optional: values mapped to 0 and 255
})
```

Values already in 0–255 are shown unchanged. Other data, such as reflectance up to 10000, is stretched using the smallest and largest channel values of complete, finite pixels unless `rgbRange` is given; normalized imagery in 0–1 needs `rgbRange: [0, 1]`. A pixel with a non-finite value in any band stays transparent. Each band must contain exactly `rasterResX * rasterResY` samples: mismatched dimensions or invalid ranges log a warning and leave the image unchanged.

Switching to RGB suppresses the scalar domain, legend, and palette control, and the color map no longer applies. `map.updateRaster('imagery', { collection, property: ['band_4', 'band_3', 'band_2'] })` changes bands without reloading, and switching back to one band restores the scalar legend preference. Raster layers from color-coded GeoTIFFs can instead be decoded into classes with a custom categorical palette; see [Thematic data](./thematic#custom-palettes).

## Prebuilt 3D meshes

[`loadMesh()`](/api/autk-map/classes/AutkMap#loadmesh) bypasses GeoJSON triangulation when you already have triangle buffers. It currently supports only `type: 'buildings'`.

Load a context collection first to establish the shared origin. Every mesh XY coordinate must be relative to `map.layerManager.origin`, not an absolute projected coordinate. For example, the shared core triangulator produces compatible local-space buffers:

<ClientOnly>
  <CodePlayground :code="meshCode" out="both" :auto-run="false" />
</ClientOnly>

Custom mesh generators should supply [`LayerGeometry`](/api/autk-core/interfaces/LayerGeometry) position/index buffers and [`LayerComponent`](/api/autk-core/interfaces/LayerComponent) vertex/triangle counts and source feature metadata that describe those buffers in rendering order. A component can span multiple geometry chunks; their array lengths need not match. Optional `thematic` entries must correspond one-to-one with the components so picking and colors refer to the correct parts. Calling `loadMesh()` before the origin is initialized throws.

</div>
