---
package: autk-plot
title: Composing views
outline: deep
---

<script setup>
const layoutCode = `
import { AutkMap } from '@urban-toolkit/autk-map';
import { Barchart } from '@urban-toolkit/autk-plot';

const collection = await fetch('/data/mnt_neighs_proj.geojson').then((r) => r.json());

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('neighborhoods', { collection, type: 'polygons' });
map.draw();

new Barchart({
  div: mounts.plot,
  data: collection,
  attributes: ['properties.ntaname', 'properties.shape_area'],
  labels: { axisX: 'Neighborhood', axisY: 'Area' },
  width: 520,
  height: 300,
});
`

const layoutGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'main-map',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'area-chart',
    type: 'barchart',
    dataRef: 'neighborhoods',
    x: 'ntaname',
    y: 'shape_area',
  },
  layout: { type: 'horizontal', gap: 12 },
}`

const layoutPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(name="main-map", layers=[ak.Layer(neighborhoods)]),
        ak.Barchart(name="area-chart", source=neighborhoods, x="ntaname", y="shape_area"),
    ],
    layout=ak.Layout(type="horizontal", gap=12),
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
  width: 24%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Composing views

Real urban analytics applications rarely stop at a single map. Autark lets you combine spatial databases, multiple maps, interactive charts, and GPU compute passes into one coordinated interface.

## Multi-view layout

<ClientOnly>
  <CodePlayground
    :code="layoutCode"
    :grammar-spec="layoutGrammar"
    :python-code="layoutPython"
    out="dom"
    :auto-run="false"
    :canvas-height="360"
    :mounts="[{ name: 'plot', height: 340 }]"
  />
</ClientOnly>

<ApiOnly mode="js">

With `autark`, you control the DOM layout directly (CSS Flexbox, Grid, or any frontend framework) and pass your own `<canvas>` and container `<div>` elements into `AutkMap` and `autk-plot` constructors. Multiple views can share one `AutkDb` instance and coordinate selections through `map.events` and `plot.plotEvents`.

</ApiOnly>

<ApiOnly mode="grammar">

An `autk-grammar` spec composes an entire multi-view app from top-level sections (`workspaces`, `data`, `compute`, `map`, `plot`, `links`, and `layout`). Both `map` and `plot` accept either a single object or an array of views, and `layout` arranges all panes automatically.

| Option | Type | Description |
|---|---|---|
| `layout.type` | `'vertical' \| 'horizontal' \| 'grid'` | How map and plot panes are arranged (defaults to `'vertical'`). |
| `layout.columns` | `number` | Number of grid columns when `type` is `'grid'` (defaults to `2`). |
| `layout.gap` | `number` | Spacing in pixels between panes (defaults to `0`). |

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, pass a list of `ak.Map` and chart views into `ak.Spec(data=[...], transforms=[...], views=[...], links=[...], layout=ak.Layout(...))`.

| Parameter | Type | Description |
|---|---|---|
| `type` | `'vertical' \| 'horizontal' \| 'grid'` | Pane arrangement (defaults to `'vertical'`). |
| `columns` | `int` | Number of grid columns when `type='grid'`. |
| `gap` | `int` | Spacing in pixels between panes. |

</ApiOnly>

## Validation and export

<ApiOnly mode="js">

All `autark` packages ship TypeScript declarations so bundlers (Vite, Rollup, Webpack) and IDEs validate calls at build time. Because `autk-db`, `autk-map`, `autk-compute`, and `autk-plot` are standard ES modules, they integrate into any web application or Node.js script.

</ApiOnly>

<ApiOnly mode="grammar">

Every `autk-grammar` specification is validated against the public JSON Schema published at [`/schema/autk-grammar/v1.json`](/schema/autk-grammar/v1.json). Add `"$schema"` to standalone `.json` spec files to enable inline editor autocomplete and validation.

```json
{
  "$schema": "https://autarkjs.org/schema/autk-grammar/v1.json",
  "data": [],
  "map": { "layerRefs": [] }
}
```

</ApiOnly>

<ApiOnly mode="python">

`pyautark` can validate specs locally against the UrbanSpec JSON Schema, serialize them to JSON or standalone HTML, open them in a native desktop window, or run them from the command line.

```python
spec.validate()                  # requires pyautark[validation]
data = spec.to_dict()            # plain Python dict
text = spec.to_json(indent=2)    # UrbanSpec JSON string
spec.save_html("dashboard.html") # self-contained HTML file
spec.window(height="760px")      # native desktop window (pyautark[desktop])
```

The package also installs a `pyautark` CLI for validating, opening, and exporting `.json` specs directly from a terminal.

</ApiOnly>

## Host integration and reactivity

<ApiOnly mode="js">

Wire views together imperatively through `map.events.on(...)` and `plot.plotEvents.on(...)`. When unmounting a multi-view component, call `map.destroy()` on every map and `await db.destroy()` on the shared database so WebGPU and DuckDB worker resources are released cleanly.

</ApiOnly>

<ApiOnly mode="grammar">

A host application embedding `AutkGrammar` can inspect and control the running views imperatively after `await grammar.run(spec)`.

| Member | Description |
|---|---|
| `grammar.maps` | Read-only array of the `AutkMap` instances created by the spec, in order. |
| `grammar.tours` | Active camera tour handles corresponding to each map's `camera.motion`. |
| `grammar.data` | Lazily evaluated `Promise<FeatureCollection>` map for loaded spatial layers. |
| `grammar.highlightOnMap(dataRef, ids, mapId?)` | Programmatically highlight features on a map and any linked plots. |
| `grammar.clearHighlight(dataRef?, mapId?)` | Clear active highlights on the target map and linked plots. |
| `grammar.destroy()` | Dispose all maps, plots, camera tours, and the underlying DuckDB worker. |

</ApiOnly>

<ApiOnly mode="python">

Inside Jupyter, VS Code, or Colab, `w = spec.widget()` exposes bidirectional reactive traits so Python code can observe user interactions and push state back to the browser without rebuilding the map.

```python
w = spec.widget()

# Observe plot brush selections or map double-click picks
w.observe(lambda c: print("Brushed:", c["new"]), names=["selections"])
w.observe(lambda c: print("Picked:", c["new"]), names=["picked"])

# Drive map state from Python
w.hidden = {"neighborhoods": [0, 3]}
w.feature_tooltip = {"neighborhoods": ["ntaname", "shape_area"]}
```

</ApiOnly>

</div>
