---
package: autk-map
title: Overview
---

<script setup>
const introCode = `
import { AutkMap } from "@urban-toolkit/autk-map";

const res = await fetch("/data/mnt_neighs_proj.geojson");
const geojson = await res.json();

const map = new AutkMap(canvas);
await map.init();

map.loadCollection("neighborhoods", { collection: geojson });

map.draw();
`

const introGrammarSpec = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs_proj.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:3395',
    },
  ],
  map: {
    layerRefs: [{ dataRef: 'neighborhoods' }],
  },
}`

const introPythonCode = `import pyautark as ak

neighborhoods = ak.GeoJSON(
    "neighborhoods",
    url="/data/mnt_neighs_proj.geojson",
    coordinate_format="EPSG:3395",
)

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods)])
    ],
)

spec.widget()
`

const crsMapCode = `
import { DEFAULT_WORKSPACE_CRS } from '@urban-toolkit/autk-core';
import { AutkMap } from '@urban-toolkit/autk-map';

const res = await fetch('/data/mnt_neighs.geojson');
const collection = await res.json();

const map = new AutkMap(canvas, { crs: DEFAULT_WORKSPACE_CRS });
await map.init();

map.loadCollection('neighborhoods', { collection, sourceCrs: 'EPSG:4326' });
map.draw();
`

const crsMapGrammar = `{
  workspaces: [
    { coordinateFormat: 'EPSG:3395', precisionGrid: 0.01 },
  ],
  data: [
    {
      type: 'geojson',
      outputTableName: 'neighborhoods',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [{ dataRef: 'neighborhoods' }],
  },
}`

const crsMapPython = `import pyautark as ak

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

const lifecycleCode = `
import { AutkMap } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());
const map = new AutkMap(canvas, { showUi: false });
await map.init();
map.loadCollection('neighborhoods', { collection: neighborhoods });
map.draw();

output('<button type="button">Destroy map</button><p>The floating map UI is disabled.</p>');
const button = mount.querySelector('button');
button.addEventListener('click', () => {
  // Call this in your component unmount callback as well.
  map.destroy();
  button.disabled = true;
  button.textContent = 'Map destroyed — click Run to create another';
});
`

const lifecycleGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs_proj.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:3395',
    },
  ],
  map: {
    showUi: false,
    layerRefs: [{ dataRef: 'neighborhoods' }],
  },
}`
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

<h1 id="autk-map" class="package-title">autk-map <PackageBadge pkg="autk-map" color="0ea5e9" /></h1>

Autark renders geospatial data directly in the browser with [WebGPU](https://webgpu.org/). It handles [GeoJSON](https://geojson.org/), semantic [OpenStreetMap](https://www.openstreetmap.org/) layer types, rasters, terrain, and thematic color scales without requiring a tile server.

**Key capabilities**

- Render **2D and 3D layers** with WebGPU including buildings, roads, parks, water, surface, points, lines, polygons, and rasters.
- Load [GeoJSON](https://geojson.org/) in any coordinate system and reproject it into the map's **workspace CRS**.
- Color layers by attribute with **sequential, diverging, or categorical** maps, legends, and custom palettes.
- Explore with **click, hover, tooltips, selection, and skipping**, sharing the same feature IDs as linked charts.
- Add **satellite or street imagery**, **streamed elevation**, and true-color **RGB rasters** to the scene.

## Package installation

<ApiTabs>
  <template #js>

```bash
npm install @urban-toolkit/autk-map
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

## Initialization

Creating a map loads one or more geospatial layers into a shared workspace coordinate system and renders them with WebGPU.

<ApiOnly mode="js">

With `autark`, create an `AutkMap` with an HTML `<canvas>`, await `init()`, load your collections, and call `draw()`.

</ApiOnly>

<ApiOnly mode="grammar">

With `autk-grammar`, declare your sources in `data` and list the layers to draw under `map.layerRefs`.

</ApiOnly>

<ApiOnly mode="python">

With `pyautark`, build data sources (`ak.GeoJSON`, `ak.OSM`, …), wrap layers in `ak.Map(layers=[...])`, and display with `spec.widget()`, `spec.window()`, or `spec.save_html()`.

</ApiOnly>

<ClientOnly>
  <CodePlayground
    :code="introCode"
    :grammar-spec="introGrammarSpec"
    :python-code="introPythonCode"
    out="dom"
    :auto-run="false"
  />
</ClientOnly>

:::warning WebGPU required
Map rendering requires WebGPU. Use a recent **Chrome**, **Edge**, **Firefox**, or **Safari**. See the browser support table in [Getting started](/introduction).
:::

## Coordinate systems

Every map renders in one **workspace CRS**, defaulting to [`EPSG:3395`](/api/autk-db/variables/DEFAULT_WORKSPACE_CRS) (World Mercator in meters). Incoming vector datasets in another coordinate system (such as `EPSG:4326` longitude and latitude) are reprojected into the workspace CRS on load.

<ClientOnly>
  <CodePlayground
    :code="crsMapCode"
    :grammar-spec="crsMapGrammar"
    :python-code="crsMapPython"
    out="dom"
    :auto-run="false"
  />
</ClientOnly>

<ApiOnly mode="js">

Keep the database and map on the same workspace `crs`, otherwise features land in the wrong place. Data exported by `db.getLayer()` is already projected, so load it **without** `sourceCrs`. Custom Proj4js definitions can be registered beforehand with `registerCrs()` from `@urban-toolkit/autk-core`. On the map, only `map.loadCollection()` accepts `sourceCrs` for vector layers; raster collections, imagery, terrain, and `map.loadMesh()` always use the workspace `crs`.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, both workspace and source coordinate systems use `coordinateFormat`. Each entry in `workspaces` requires both `coordinateFormat` and a positive `precisionGrid`.

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, pass `coordinate_format` on `ak.GeoJSON`, `ak.CSV`, `ak.JSON`, or `ak.GeoTIFF` sources when the input is not in `EPSG:4326`. `ak.GeoJSON.from_geopandas()` reprojects GeoDataFrames to `EPSG:4326` automatically.

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Configure the storage CRS on `ak.Spec` with `workspaces=[ak.Workspace("EPSG:4326", 1e-7)]`. Source coordinate formats describe the input independently.
:::

</ApiOnly>

Reprojection is horizontal only and does not densify geometry, resample rasters, or convert vertical datums. Terrain requires projected, linear coordinates, so a geographic workspace cannot display it.

## UI options and lifecycle

Maps include optional floating controls (layer menu, legend, and selection tools) alongside a compact bottom-left credit strip (**Made with Autark** plus attribution for any visible tile imagery). Hiding the floating UI does not disable programmatic layer, selection, or camera controls.

<ClientOnly>
  <CodePlayground :code="lifecycleCode" :grammar-spec="lifecycleGrammar" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Pass `{ showUi: false }` or `{ showUi: { menu, legend, selection } }` as the second `AutkMap` constructor argument, and change visibility later with `updateUi()` (`uiConfig` exposes the resolved settings).

When removing the canvas or leaving the page, call [`map.destroy()`](/api/autk-map/classes/AutkMap#destroy) to cancel the render loop, remove event bindings and floating UI, and release GPU resources. Calling it again is safe, though a destroyed map should not be reused. If a component can unmount while `init()` is pending, defer cleanup until that promise settles.

### Explicit mutation errors

Invalid `loadCollection()`, `loadTiles()`, `updateThematic()`, `updateRaster()`, `updateRenderInfo()`, and `updateColorMap()` calls throw synchronous errors instead of failing silently, leaving the previous map state intact. `removeLayer('missing')` and repeated `destroy()` calls remain idempotent no-ops.

</ApiOnly>

<ApiOnly mode="grammar">

Set `showUi: false` on a `map` entry to hide the floating layer menu and legend. Call `grammar.destroy()` when unmounting to dispose of all maps, plots, and GPU resources created by the spec.

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `ak.Map(layers=layers, show_ui=False)` to hide all controls. For a menu without a legend, use `show_ui={"menu": True, "legend": False}`.
:::

</ApiOnly>

For navigation and resetting the view, see [Camera controls](./interactions#camera-controls).

## Core concepts

Map rendering in Autark builds on seven core concepts, each covered in its own page.

- **Layer IDs** uniquely identify each layer so later updates to thematic data or render state can target it.
- **Layer types** distinguish semantic urban context (`surface`, `parks`, `water`, `roads`, `buildings`) from generic datasets (`points`, `polylines`, `polygons`, `raster`).
- **Render state** controls opacity, visibility, picking, point size, line width, borders, and thematic coloring without reloading geometry.
- **Thematic data** pairs a color scale with a feature property path to color attributes.
- **Interactions** add click, hover, tooltips, selection, and skipping without modifying layer data.
- **Terrain data** drapes loaded layers over real topography from an elevation raster or streamed tiles.
- **Imagery** places a web tile basemap beneath vector layers.

Explore each topic in [Layers data](./layers), [Styling](./styling), [Thematic data](./thematic), [Interactions](./interactions), [Terrain data](./terrain), and [Imagery data](./imagery).

</div>
