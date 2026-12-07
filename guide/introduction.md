<script setup>
const introCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Battery Park City", "Financial District"],
  },
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads", "buildings"],
  }
});

const map = new AutkMap(canvas, { showUi: false });
await map.init();

for (const layerData of db.getLayersMetadata()) {
  const geojson = await db.getLayer(layerData.name);
  map.loadCollection(layerData.name, { collection: geojson, type: layerData.type });
}

map.draw();
`

const introGrammarSpec = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: {
        geocodeArea: 'New York',
        areas: ['Battery Park City', 'Financial District'],
      },
      autoLoadLayers: {
        layers: ['surface', 'parks', 'water', 'roads', 'buildings'],
      },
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

const introPythonCode = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Battery Park City", "Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[
        ak.Map(
            layers=[
                ak.Layer("osm_surface"),
                ak.Layer("osm_parks"),
                ak.Layer("osm_water"),
                ak.Layer("osm_roads"),
                ak.Layer("osm_buildings"),
            ]
        )
    ],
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

# Introduction

Autark is a serverless toolkit for urban visual analytics. Maps, charts, data, and computation run directly in the browser with no server or uploads.

Combine OpenStreetMap extracts, Overpass queries, GeoJSON, CSV, JSON, and GeoTIFF imagery directly in the browser. Give each project its own workspace and coordinate system, then use DuckDB-powered SQL to query, spatially join, aggregate, and export your tables.

Bring your datasets to life by exploring buildings, roads, terrain, imagery, rasters, and thematic layers in 2D and 3D maps powered by WebGPU. Analyze the urban scene directly on the GPU with sky exposure, shadows, visibility, view scores, regression-style models, or any custom metric written in WGSL.

Linked D3 charts keep the conversation going, moving clicks, hovers, and brushes smoothly between chart and map. Compare distributions, temporal rhythms, and multi-attribute patterns with scatterplots, histograms, bar charts, heat matrices, parallel coordinates, and tables, all bound directly to the same GeoJSON features with shared color scales and selection provenance.

The city is your dataset. The browser is your lab. One street or an entire city. Raw data to insight. One browser tab.

## Ways to use Autark

Autark provides three interfaces over the same browser-native WebGPU and DuckDB-WASM engine.

| Interface | Best for |
| --- | --- |
| **autark** | Direct JavaScript / TypeScript control over database queries, WebGPU layers, custom shaders, and D3 plots |
| **autk-grammar** | Declarative JSON specifications (**UrbanSpec**) that wire data, compute, maps, plots, and linked views together |
| **pyautark** | Authoring UrbanSpecs from Python in Jupyter notebooks, standalone HTML exports, or native desktop windows |

All three interfaces share the same four core capabilities.

- **[Spatial Database (`autk-db`)](/autk-db/)**. Load OpenStreetMap, GeoJSON, CSV, JSON, and GeoTIFF into DuckDB-WASM workspaces with SQL and spatial joins.
- **[2D & 3D Maps (`autk-map`)](/autk-map/)**. WebGPU vector, raster, imagery, and terrain rendering with colormaps and interactive selection.
- **[GPU Computing (`autk-compute`)](/autk-compute/)**. WGSL shaders and GPU render passes for sky exposure, shadows, visibility, and per-feature analytics.
- **[Linked Plots (`autk-plot`)](/autk-plot/)**. Interactive D3.js charts synchronized bidirectionally with the map.

## Installation

Choose your preferred interface below.

<ApiTabs>
  <template #js>

```bash
# Complete toolkit
npm install @urban-toolkit/autk

# Or individual modules (autk-core is bundled automatically)
npm install @urban-toolkit/autk-db
npm install @urban-toolkit/autk-map
npm install @urban-toolkit/autk-compute
npm install @urban-toolkit/autk-plot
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
pip install "pyautark[widget]"      # Jupyter widget (anywidget, zero local server)
pip install "pyautark[validation]"  # Validate specs against the UrbanSpec JSON Schema
pip install "pyautark[desktop]"     # Native desktop window (pywebview)
```

  </template>
</ApiTabs>

<ApiOnly mode="js">

Autark packages are published on [npm](https://www.npmjs.com/package/@urban-toolkit/autk). `@urban-toolkit/autk-core` contains shared low-level primitives and is installed automatically as a dependency.

</ApiOnly>
<ApiOnly mode="grammar">

[`@urban-toolkit/autk-grammar`](https://www.npmjs.com/package/@urban-toolkit/autk-grammar) is published on [npm](https://www.npmjs.com/package/@urban-toolkit/autk-grammar) and bundles the Autark 5 runtime modules and the UrbanSpec JSON Schema.

</ApiOnly>
<ApiOnly mode="python">

[`pyautark`](https://pypi.org/project/pyautark/) is published on PyPI and requires Python 3.10 or later.

</ApiOnly>

## Quick Start

The interactive playground below loads OpenStreetMap data for Battery Park City and the Financial District in New York and renders a full 3D city map with surface, parks, water, roads, and buildings. Switch between **autark**, **autk-grammar**, and **pyautark** and click **Run** to execute it directly in your browser.

<ClientOnly>
  <CodePlayground
    :code="introCode"
    :grammar-spec="introGrammarSpec"
    :python-code="introPythonCode"
    out="dom"
    :auto-run="false"
  />
</ClientOnly>

<ApiOnly mode="js">

The `canvas` argument passed to `AutkMap` must be a reference to a DOM node containing an HTML canvas. The second argument is an options object where `showUi: false` hides the built-in layer menu and `crs` sets the workspace coordinate system.

</ApiOnly>
<ApiOnly mode="grammar">

Pass container element ids to `new AutkGrammar({ map, plot })` and call `await grammar.run(spec)`. In this playground, the canvas and plot panes are created automatically from the spec's `layout`.

</ApiOnly>
<ApiOnly mode="python">

In Python, call `spec.widget()` in Jupyter, `spec.window()` for a native desktop window, or `spec.save_html("map.html")` to export a standalone page. In this playground, `spec.widget()` runs Python live via Pyodide and renders the generated UrbanSpec directly below.

</ApiOnly>

:::tip Make changes to the examples
Try removing `"buildings"` from the `layers` list, then click **Run** or press **⌘/Ctrl + Enter**. Edits are saved in this browser. Use **Copy** to copy the current file or **Reset** to restore the original.
:::

## Serverless by Design

All Autark packages run in the browser without a backend. Data is fetched directly from public APIs such as the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) or from static file servers. Queries run inside a [DuckDB](https://duckdb.org/docs/current/clients/wasm/overview) instance in the browser. Map visualization and analytical compute workloads use [WebGPU](https://webgpu.org/). Interactive plots are built using [D3.js](https://d3js.org/).

:::info Browser requirements
Map rendering and GPU computing require a browser or webview with **WebGPU** support, regardless of whether you use `autark`, `autk-grammar`, or `pyautark`. Spatial database queries and plots work in any modern browser. The table below shows the compatible browser versions.

| Browser | Support Status | Minimum Version |
|---|---|---|
| Chrome | Full | 113+  |
| Edge | Full | 113+ |
| Safari | Full | 26+  |
| Firefox | Full | 141+ |
| Opera | Full | 99+ |
:::


## Where to go next

<div class="learn-tracks">
  <a class="learn-track" href="/autk-db/">
    <span class="learn-track-kicker">User Guide</span>
    <span class="learn-track-title">Learn how to use Autark’s packages and APIs.</span>
    <span class="learn-track-text">Reference pages for autk-db, autk-map, autk-plot, and autk-compute, with runnable examples.</span>
    <span class="learn-track-link">Open the User Guide →</span>
  </a>
  <a class="learn-track" href="/tutorial/">
    <span class="learn-track-kicker">Tutorial</span>
    <span class="learn-track-title">Learn urban data analysis with Autark.</span>
    <span class="learn-track-text">Urban data analysis tutorial covering from raw data to GPU-powered analysis. Edit and run the cells as you go.</span>
    <span class="learn-track-link">Start the tutorial →</span>
  </a>
</div>

</div>
