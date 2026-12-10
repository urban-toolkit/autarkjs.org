---
package: autk-plot
title: Composing views
outline: deep
---

<script setup>
const layoutCode = `
import { AutkMap, MapEvent } from '@urban-toolkit/autk-map';
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const collection = await fetch('/data/mnt_neighs_proj.geojson').then((r) => r.json());

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('neighborhoods', { collection, type: 'polygons' });
map.updateRenderInfo('neighborhoods', { isClick: true });
map.draw();

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection,
  attributes: { axis: ['shape_area', '@transform'] },
  transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
  labels: { axis: ['Area range', 'Neighborhood count'], title: 'Neighborhood area distribution' },
  width: plot.clientWidth || 640,
  height: 320,
  margins: { left: 56, right: 20, top: 44, bottom: 64 },
  events: [PlotEvent.CLICK],
});

map.events.on(MapEvent.CLICK, ({ selection }) => {
  chart.setSelection(selection);
});

chart.events.on(PlotEvent.CLICK, ({ selection }) => {
  map.setSelection('neighborhoods', selection);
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
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    axisLabels: ['Area range', 'Neighborhood count'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Neighborhood area distribution',
    width: 640,
    height: 320,
    events: ['click'],
  },
  links: [{ source: 'area-chart', target: 'main-map' }],
  layout: { type: 'vertical', gap: 12 },
}`

const layoutPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
sel = ak.point("area-chart")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(name="main-map", layers=[ak.Layer(neighborhoods, id="neighborhoods")]),
        ak.Histogram(
            name="area-chart",
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Neighborhood area distribution",
            width=640,
            height=320,
            selection=sel,
        ),
    ],
    links=[ak.Link(sel, target="neighborhoods")],
    layout=ak.Layout(type="vertical", gap=12),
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

Click a neighborhood or an area-range bar to highlight the matching features in both views.

<ApiOnly mode="js">

With `autark`, you control the DOM layout directly (CSS Flexbox, Grid, or any frontend framework) and pass your own `<canvas>` and container `<div>` elements into `AutkMap` and `AutkPlot` constructors. Multiple views can share one `AutkDb` instance and coordinate selections through `map.events` and `plot.events`.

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

In `pyautark`, pass a list of `ak.Map` and chart views into `ak.Spec(data=[...], transforms=[...], views=[...], links=[...], layout=ak.Layout(...))`. Give plots in a `'grid'` layout explicit `width` and `height` values so they fit their cells cleanly.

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

### Python to UrbanSpec reference

Each `pyautark` builder serializes directly to standard UrbanSpec fields:

| `pyautark` | UrbanSpec |
|---|---|
| source `name` / `url` / `values` | `outputTableName`, `*FileUrl` / `*Object` |
| `ak.latlng(lat, lon)`, `ak.wkt(col)` | `geometryColumns` |
| `ak.OSM(area=..., layers=[...])`, `bbox=...` | `queryArea`, `autoLoadLayers` |
| `ak.Layer(source, id=..., visible=False)` | `dataRef`, `title`, `isSkip` |
| `.encode(color=ak.field(path, scale))` | `getFnv`, `isColorMap`, `colorMapInterpolator` |
| `ak.Scale(type="categorical", domain=..., colors=...)` | `colorMapDomain`, `colorMapCategoryColors` |
| `.style(color, opacity, strokeColor, width, size)` | `color`, `opacity`, `stroke`, `width`, `pointSize` |
| `ak.SpatialJoin` / `ak.Heatmap` | `data` entries with `type: 'join'` / `'heatmap'` |
| `ak.Compute.gpgpu` / `ak.Compute.render` | `compute` entries (`wgslFunction` / `type: 'render'`) |
| `ak.Map(name=..., basemap=..., camera=...)` | `map` with `id`, `basemap`, `camera` |
| `ak.Link(selection, target)` | `links[]` |

</ApiOnly>

## Host integration and reactivity

<ApiOnly mode="js">

Wire views together imperatively through `map.events.on(...)` and `plot.events.on(...)`. When unmounting a multi-view component, call `map.destroy()` on every map, `plot.destroy()` on every chart, and `await db.destroy()` on the shared database so WebGPU and DuckDB worker resources are released cleanly.

</ApiOnly>

<ApiOnly mode="grammar">

A host application embedding `AutkGrammar` can inspect and control the running views imperatively after `await grammar.run(spec)`.

| Member | Description |
|---|---|
| `grammar.maps` | Read-only array of the `AutkMap` instances created by the spec, in order. |
| `grammar.tours` | Active camera tour handles corresponding to each map's `camera.motion`. |
| `grammar.data` | Lazily evaluated `Promise<FeatureCollection>` map for loaded spatial layers. |
| `grammar.mapLayers(dataRef, mapId?)` | Live `collection` references handed to each matching map layer. |
| `grammar.plotCollection(plotId)` | Live `FeatureCollection` handed to a plot view. |
| `grammar.on(event, handler)` | Listen for `'map:picking'` and `'plot:selection'` events across views. |
| `grammar.highlightOnMap(dataRef, ids, mapId?)` | Programmatically highlight features on a map and any linked plots. |
| `grammar.setPlotSelection(plotId, ids)` | Programmatically select rows in a plot and its linked map layers. |
| `grammar.clearHighlight(dataRef?, mapId?)` | Clear active highlights on the target map and linked plots. |
| `grammar.destroy()` | Dispose all maps, plots, camera tours, and the underlying DuckDB worker. |

### Low-level host and adapter API

Hosts that run parts of a spec themselves (for example, preloading data on a server or inspecting each GPU pass) can use `arrangeViews(spec)` to lay out map/plot panes, `createComputeSteps()` to execute `workspaces`, `data`, and `compute` step by step against a host-owned `AutkDb`, or pass `{ wrapDataAdapter, wrapComputeAdapter }` into `new AutkGrammar(targets, options)`. For Node.js environments without WebGPU, `@urban-toolkit/autk-grammar/data` exports `createDataAdapter`, `dataPhases`, `enterWorkspace`, and `tableKey` without importing `autk-map`, `autk-plot`, or `autk-compute`.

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
w.feature_tooltip = {"neighborhoods": {"ntaname": "Neighborhood", "shape_area": "Area"}}
```

</ApiOnly>

</div>
