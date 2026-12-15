---
package: autk-map
title: Terrain data
---

<script setup>
const fixedTerrainCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/osm/niteroi_praias_baia.osm.pbf",
  queryArea: {
    geocodeArea: "Niterói",
    areas: ["Região Praias da Baía"],
  },
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads"],
  },
});

await db.loadGeoTiff({
  geotiffFileUrl: "/data/niteroi-elevation.tif",
  sourceCrs: "EPSG:3395",
  outputTableName: "elevation",
});

const map = new AutkMap(canvas);
await map.init();

for (const { name, type } of db.getLayersMetadata()) {
  const collection = await db.getLayer(name);
  map.loadCollection(name, { collection, type });
}

const elevation = await db.getRaster("elevation");
await map.loadTerrain({ source: { collection: elevation, property: "band_1" } });
map.resetCamera();
const center = map.camera.getLookAt();
const distance = map.camera.getEye()[2];
map.camera.resetCamera([0, 0, 1], center, [center[0], center[1] - distance * 0.5, distance * 0.866]);
map.camera.update();
map.draw();
`

const fixedTerrainGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/osm/niteroi_praias_baia.osm.pbf',
      outputTableName: 'niteroi',
      queryArea: { geocodeArea: 'Niterói', areas: ['Região Praias da Baía'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads'] },
    },
    {
      type: 'geotiff',
      geotiffFileUrl: '/data/niteroi-elevation.tif',
      outputTableName: 'elevation',
      coordinateFormat: 'EPSG:3395',
    },
  ],
  map: {
    terrain: { dataRef: 'elevation', band: 'band_1' },
    camera: { pitch: 30 },
    layerRefs: [
      { dataRef: 'niteroi_surface' },
      { dataRef: 'niteroi_parks' },
      { dataRef: 'niteroi_water' },
      { dataRef: 'niteroi_roads' },
    ],
  },
}`

const streamedTerrainCode = `
import { AutkMap, TILE_SOURCES, TERRAIN_TILE_SOURCES } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas, { showUi: false });
await map.init();

// Streamed elevation needs a starting view when no vector layer sets the origin.
map.setView({ center: { latitude: 46.6863, longitude: 7.8632 }, zoom: 12 });
await map.loadTerrain({
  source: TERRAIN_TILE_SOURCES.awsTerrarium,
  levels: 6,
  windowSize: 512,
});
map.loadTiles("imagery", { source: TILE_SOURCES.osmLight });
map.draw();
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 22%;
  white-space: nowrap;
}

.package-page table th:nth-child(2),
.package-page table td:nth-child(2) {
  width: 22%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Terrain data

By default, Autark renders maps on a flat ground plane. **Terrain mode** replaces that plane with a 3D heightfield so buildings, roads, parks, water, and tile imagery drape over real topography. All existing layers, thematic color scales, and interactions keep working as they are sampled against the heightfield.

Terrain comes from either a **fixed elevation raster** loaded into DuckDB (such as a GeoTIFF) or **streamed elevation tiles** from a tile provider.

:::warning Projected CRS required
Terrain requires projected, linear coordinates, so a geographic workspace (`EPSG:4326`) cannot display it. Elevation in meters is converted to the workspace's linear units, and the elevation raster and vector layers must share the map's workspace CRS.
:::

## Fixed elevation raster

Load an elevation GeoTIFF into DuckDB alongside your vector context, then bind the elevation band (`band_1`) as the map's terrain source. The example below drapes Niterói's Praias da Baía OSM layers over a bundled 439 × 512 elevation crop ([dataset metadata](/data/niteroi-elevation.json)).

<ClientOnly>
  <CodePlayground :code="fixedTerrainCode" :grammar-spec="fixedTerrainGrammar" out="dom" :auto-run="false" :canvas-height="520" />
</ClientOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Set `terrain=ak.Terrain(elevation, band="band_1")` on `ak.Map` for a local elevation raster, or `terrain=ak.TerrainTiles()` to stream AWS Terrarium tiles.
:::

</ApiOnly>

<ApiOnly mode="js">

Call [`map.loadTerrain({ source: { collection, property } })`](/api/autk-map/classes/AutkMap#loadterrain) with the packed raster returned by `db.getRaster()`. The raster is already in the workspace CRS and can also initialize an empty map from its bounds when no vector layer is loaded first.

| Option | Type | Description |
|---|---|---|
| `source.collection` | `FeatureCollection` | Packed raster exported by `db.getRaster()`. |
| `source.property` | `string` | Band name holding elevation values (e.g. `'band_1'`). |

</ApiOnly>

<ApiOnly mode="grammar">

Set `terrain` on a `map` entry to reference a loaded raster table (`dataRef`) and an optional band (`band`, defaults to the first band).

| Option | Type | Description |
|---|---|---|
| `dataRef` | `string` | Name of the elevation raster table in the map's workspace. |
| `band` | `string` | Optional band ID (`'band_1'`, …) or label; defaults to the first band. |

</ApiOnly>

## Streamed elevation tiles

Instead of a local GeoTIFF, terrain can stream elevation tiles from a provider and combine them with web map imagery (see [Imagery data](./imagery)). `TERRAIN_TILE_SOURCES.awsTerrarium` (Mapzen Terrarium on AWS) is bundled, and custom tile sources accept a URL template plus `encoding: 'terrarium' | 'mapbox'`.

<ClientOnly>
  <CodePlayground :code="streamedTerrainCode" out="dom" :auto-run="false" :canvas-height="520" />
</ClientOnly>

<ApiOnly mode="grammar">

:::info autk-grammar support
[Grammar PR #53](https://github.com/urban-toolkit/autk-grammar/pull/53) adds streaming Terrarium elevation tiles.
:::

</ApiOnly>

<ApiOnly mode="js">

Streamed terrain maps need an initial `map.setView({ center, zoom })` when no vector layer establishes the origin.

| Option | Default | Description |
|---|---|---|
| `levels` | `6` | Clipmap levels to compose. |
| `windowSize` | `512` | Sample window per level. |
| `composeBudgetMs` | `4` | CPU budget checked between four-row batches. |
| `overlaySize` | `2048` | Drape target for imagery and 2D layers (`64`–`4096`; ~185 MB at `2048` vs ~740 MB at `4096`). |

Imagery is independent of terrain, so you can load it before or after terrain, hide it with `updateRenderInfo()`, and call `removeTerrain()` without losing imagery, vector layers, or the camera.

### Terrain lifecycle

Height validation is enabled by default to filter isolated spikes and pits using physical sample spacing and coarser references while preserving negative elevations. Customize thresholds with `validation: { minDeviation, maxSlope, madMultiplier }`, pass `validation: false` for raw heights, and inspect counts with `map.getTerrainValidationStats()`.

Call [`map.removeTerrain()`](/api/autk-map/classes/AutkMap#removeterrain) followed by `map.resetCamera()` to release terrain resources and return to the flat ground plane without reloading vector layers.

</ApiOnly>

</div>
