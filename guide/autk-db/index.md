---
package: autk-db
title: Overview
---

<script setup>
const introCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

console.log(db.getTablesMetadata())
`

const workflowCode = `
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

const workflowGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
}`

const workflowPython = `import pyautark as ak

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

<h1 id="autk-db" class="package-title">autk-db <PackageBadge pkg="autk-db" color="f59e0b" /></h1>

`autk-db` is a browser-native spatial database powered by [DuckDB](https://duckdb.org/docs/current/clients/wasm/overview). It lets you load, query, and transform urban data entirely on the browser.

**Key capabilities:**

- Load [OpenStreetMap](https://www.openstreetmap.org/) from the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) or a local `.pbf` extract, plus **GeoJSON**, **CSV**, **JSON** (coordinates or WKT), and **GeoTIFF** imagery, including color-coded rasters.
- Keep each project in its own **workspace**, with its own coordinate system and precision grid, and reproject incoming data on load.
- Query and combine tables with **DuckDB SQL**: spatial joins, distance predicates, aggregation, and joins against compact rasters.
- Export any table as GeoJSON for `autk-map`, `autk-plot`, `autk-compute`, or another tool.

## Package installation

<ApiTabs>
  <template #js>

```bash
npm install @urban-toolkit/autk-db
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

Autark runs DuckDB and its official spatial extension directly in the browser.

<ApiOnly mode="js">

In **autark**, create an `AutkDb` instance and await `init()` to start DuckDB-WASM and load the spatial extension.

</ApiOnly>
<ApiOnly mode="grammar">

In **autk-grammar**, DuckDB initializes automatically when `grammar.run(spec)` executes the `data` section.

</ApiOnly>
<ApiOnly mode="python">

In **pyautark**, DuckDB initializes automatically inside the bundled browser runtime when you render with `spec.widget()`, `spec.window()`, or `spec.save_html()`.

</ApiOnly>

<ApiOnly mode="js">

<ClientOnly>
  <CodePlayground :code="introCode" out="console" :auto-run="false" />
</ClientOnly>

</ApiOnly>


## Browser assets and cleanup

<ApiOnly mode="js">

By default, `db.init()` loads four DuckDB worker and WASM files from the same directory as the bundled `autk-db` script. Copy those four files from `node_modules/@urban-toolkit/autk-db/dist/` into your public assets directory, or point `init()` to a custom path or CDN.

```ts
await db.init({ assetBaseUrl: '/assets/duckdb/' })
// Or opt into jsDelivr CDN:
// await db.init({ useCdn: true })
```

If your Vite configuration excludes `@urban-toolkit/autk-db` from dependency pre-bundling, add `'@urban-toolkit/autk-db > @turf/turf'` to `optimizeDeps.include` so Vite pre-bundles its CommonJS dependencies in dev mode. In Node.js, `autk-db` uses its installed DuckDB package directly and ignores browser asset options.

`db.init()` is safe to call more than once and shares concurrent initialization. When your component or page unmounts, call `await db.destroy()` to close the connection, terminate the DuckDB worker, and release raster memory. A destroyed instance can be initialized again later. See [`AutkDbInitOptions`](/api/autk-db/interfaces/AutkDbInitOptions) for all options.

</ApiOnly>
<ApiOnly mode="grammar">

`AutkGrammar` initializes and manages `AutkDb` automatically when `grammar.run(spec)` executes the `data` section. In a browser app, serve the four DuckDB worker and WASM files beside your bundle (copied from `node_modules/@urban-toolkit/autk-db/dist/`). If your Vite configuration excludes `@urban-toolkit/autk-db` from dependency pre-bundling, add `'@urban-toolkit/autk-db > @turf/turf'` to `optimizeDeps.include`.

```ts
const grammar = new AutkGrammar({ map: 'map-canvas', plot: 'plot-div' })
await grammar.run(spec)

// Release maps, plots, camera tours, and the DuckDB worker on unmount
grammar.destroy()
```

Calling `grammar.run(spec)` again on the same instance cleans up the previous run automatically. Call `grammar.destroy()` when removing the host component from the page so WebGPU and DuckDB worker resources are freed.

</ApiOnly>
<ApiOnly mode="python">

`pyautark` packages the DuckDB worker and WASM files directly inside the Python wheel beside `autark-widget.js`, so `spec.widget()`, `spec.window()`, and `spec.save_html()` work with no local asset server or bundler configuration. Self-hosting those assets works offline for local files, though DuckDB's spatial extension may still require network access on first use.

```python
w = spec.widget()       # Bundled runtime inside Jupyter, VS Code, or Colab
spec.save_html("map.html")  # Self-contained HTML file, no Python runtime needed
```

Resources are released automatically when a notebook cell is re-run, a widget is closed, or a desktop window exits. Because notebook kernels cache the loaded widget bundle in memory, restart the kernel and reload the page after upgrading `pyautark`.

</ApiOnly>

## Basic workflow

Most spatial data workflows follow a three-step pattern. First, load one or more datasets into named DuckDB tables. Next, inspect, filter, join, or transform those tables inside DuckDB. Finally, pass the resulting tables into maps, plots, or GPU compute passes.

<ClientOnly>
  <CodePlayground
    :code="workflowCode"
    :grammar-spec="workflowGrammar"
    :python-code="workflowPython"
    out="console"
    :auto-run="false"
  />
</ClientOnly>

</div>