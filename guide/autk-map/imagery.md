---
package: autk-map
title: Imagery data
---

<script setup>
const tilesCode = `
import { AutkMap, TILE_SOURCES } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((r) => r.json());

const map = new AutkMap(canvas);
await map.init();

map.loadCollection('neighborhoods', { collection: neighborhoods, type: 'polygons' });
map.updateRenderInfo('neighborhoods', { opacity: 0.35 });
map.loadTiles('imagery', { source: TILE_SOURCES.osmLight, opacity: 0.95 });

map.draw();
`

const tilesGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    basemap: { source: 'osmLight', opacity: 0.95, title: 'Basemap' },
    layerRefs: [{ dataRef: 'neighborhoods', opacity: 0.35 }],
  },
}`

const tilesPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(
            basemap=ak.Basemap("osmLight", opacity=0.95, title="Basemap"),
            layers=[ak.Layer(neighborhoods).style(opacity=0.35)],
        )
    ],
)
spec.widget()
`

const customTilesCode = `
import { AutkMap } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((r) => r.json());

const map = new AutkMap(canvas);
await map.init();

map.loadCollection('neighborhoods', { collection: neighborhoods, type: 'polygons' });
map.updateRenderInfo('neighborhoods', { opacity: 0.35 });
map.loadTiles('esri-streets', {
  source: {
    urlTemplate: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: { text: 'Tiles © Esri', url: 'https://www.esri.com/' },
    maxZoom: 19,
  },
  opacity: 0.95,
});

map.draw();
`

const customTilesGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    basemap: {
      source: {
        urlTemplate: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles © Esri',
        maxZoom: 19,
      },
      opacity: 0.95,
      title: 'Esri Street Map',
    },
    layerRefs: [{ dataRef: 'neighborhoods', opacity: 0.35 }],
  },
}`

const customTilesPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(
            basemap=ak.Basemap(
                source={
                    "urlTemplate": "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
                    "attribution": "Tiles © Esri",
                    "maxZoom": 19,
                },
                opacity=0.95,
                title="Esri Street Map",
            ),
            layers=[ak.Layer(neighborhoods).style(opacity=0.35)],
        )
    ],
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
  width: 18%;
  white-space: nowrap;
}

.package-page table th:nth-child(2),
.package-page table td:nth-child(2) {
  width: 28%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Imagery data

Autark draws web map tile basemaps beneath other layers and fetches tiles dynamically as the camera moves. Basemaps work under vector data, with or without terrain, and tiles stay in Web Mercator while being reprojected into a 2D mesh in the workspace CRS.

:::warning Internet required
This page fetches tiles from third-party servers. Built-in presets are conveniences, not licenses, so respect each provider's terms. OpenStreetMap's public servers forbid heavy use and bulk downloading, and Esri imagery requires its attribution to stay visible. Use your own server or a commercial provider in production.
:::

## Loading a basemap

Four built-in presets are available across all interfaces: `esriWorldImagery` (Esri satellite imagery), `openStreetMap` (standard OpenStreetMap raster tiles), `osmLight` (muted light OpenStreetMap tiles), and `osmDark` (luminance-reversed dark OpenStreetMap tiles). The light and dark OpenStreetMap themes recolor raster images on the client once per tile and cache the texture, keeping baked-in roads and labels.

<ClientOnly>
  <CodePlayground :code="tilesCode" :grammar-spec="tilesGrammar" :python-code="tilesPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Call [`map.loadTiles(layerId, { source })`](/api/autk-map/classes/AutkMap#loadtiles) with a preset from `TILE_SOURCES` (such as `TILE_SOURCES.osmLight`). When no vector layer has been loaded yet, call `map.setView({ center, zoom })` first to establish the map origin.

| Option | Type | Description |
|---|---|---|
| `source` | `TileSource` | Preset from `TILE_SOURCES` or a custom URL template object. |
| `zoomBias` | `number` | Optional zoom offset (`1` requests sharper tiles at ~4× tile count). |
| `maxTiles` | `number` | Cap on selected tiles per view (default `64`). |
| `maxCachedTiles` | `number` | Soft texture cache limit (default `256`). |

</ApiOnly>

<ApiOnly mode="grammar">

Set `basemap` on a `map` entry with a preset string or a custom source object. The map must also include at least one layer or terrain so the shared origin is established.

| Option | Type | Description |
|---|---|---|
| `source` | `string \| BasemapSource` | Preset (`'esriWorldImagery'`, `'openStreetMap'`, `'osmLight'`, `'osmDark'`) or custom source object. |
| `opacity` | `number` | Opacity from `0` to `1` (default `1`). |
| `title` | `string` | Name shown in the layer menu (default `'Basemap'`; must not match another layer name). |

</ApiOnly>

<ApiOnly mode="python">

Pass a preset string or `ak.Basemap(...)` to `ak.Map(basemap=...)`. The map must include at least one layer to establish the origin.

| Parameter | Type | Description |
|---|---|---|
| `source` | `str \| dict` | Preset (`"esriWorldImagery"`, `"openStreetMap"`, `"osmLight"`, `"osmDark"`) or custom source dict. |
| `opacity` | `float` | Opacity from `0` to `1` (default `1`). |
| `title` | `str` | Name shown in the layer list (default `"Basemap"`; must not match another layer name). |

</ApiOnly>

## Custom providers

Custom tile servers use a `urlTemplate` with `{z}`, `{x}`, and `{y}` placeholders, optional `{s}` with `subdomains`, and `{reverseY}` for TMS-style servers. An `attribution` is always required and is displayed beside the Autark credit strip.

<ClientOnly>
  <CodePlayground :code="customTilesCode" :grammar-spec="customTilesGrammar" :python-code="customTilesPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

In `autark`, `attribution` accepts a plain string, a `{ text, url }` object (with an `http(s)` URL), or an array of either, and `theme` can apply client-side `'light'`, `'dark'`, or `'original'` styling.

</ApiOnly>

<ApiOnly :mode="['grammar', 'python']">

Custom sources take `urlTemplate` and string `attribution` (both required), plus optional `minZoom`, `maxZoom`, `tileSize`, and `subdomains`.

</ApiOnly>

</div>
