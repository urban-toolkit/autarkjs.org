---
aside: true
outline: deep
package: autk-plot
title: Interactivity
---

<script setup>
const barClickCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection: geojson,
  attributes: { axis: ['shape_area', '@transform'] },
  labels: {
    axis: ['Area range', 'Neighborhood count'],
    title: 'Click an area range',
  },
  transform: {
    preset: 'binning-1d',
    options: { bins: 8, reducer: 'count' },
  },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 56, right: 20, top: 50, bottom: 64 },
  events: [PlotEvent.CLICK],
});

chart.events.on(PlotEvent.CLICK, ({ selection }) => {
  console.clear();
  console.log('Clicked indices:', selection);
});
`

const barClickGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    id: 'bar_click',
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    axisLabels: ['Area range', 'Neighborhood count'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Click an area range',
    width: 640,
    height: 360,
    events: ['click'],
  },
}`

const barClickPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
sel = ak.point("bar_click")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Click an area range",
            width=640,
            height=360,
            selection=sel,
        )
    ],
)
spec.widget()
`

const tableClickCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'table',
  collection: geojson,
  attributes: { axis: ['ntaname', 'shape_area', 'shape_leng'] },
  labels: {
    axis: ['Neighborhood', 'Area', 'Perimeter'],
    title: 'Click a row',
  },
  width: plot.clientWidth || 640,
  height: 360,
  events: [PlotEvent.CLICK],
});

chart.events.on(PlotEvent.CLICK, ({ selection }) => {
  console.clear();
  console.log('Clicked row indices:', selection);
});
`

const tableClickGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'table',
    axis: ['ntaname', 'shape_area', 'shape_leng'],
    axisLabels: ['Neighborhood', 'Area', 'Perimeter'],
    title: 'Click a row',
    width: 640,
    height: 360,
    events: ['click'],
  },
}`

const tableClickPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
sel = ak.point("table_click")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Table(
            source=neighborhoods,
            columns=["ntaname", "shape_area", "shape_leng"],
            width=640,
            height=360,
            selection=sel,
        )
    ],
)
spec.widget()
`

const scatterBrushCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: {
    axis: ['Perimeter', 'Area'],
    title: 'Brush to select neighborhoods',
  },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
  events: [PlotEvent.BRUSH],
});

chart.events.on(PlotEvent.BRUSH, ({ selection, extent }) => {
  console.clear();
  console.log({ count: selection.length, selection, range: extent?.data?.range ?? null });
});
`

const scatterBrushGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    id: 'scatter_brush',
    dataRef: 'neighborhoods',
    mark: 'scatter',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    title: 'Brush to select neighborhoods',
    width: 640,
    height: 360,
    events: ['brush'],
  },
}`

const scatterBrushPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
brush = ak.interval("scatter_brush")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Scatterplot(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            title="Brush to select neighborhoods",
            width=640,
            height=360,
            selection=brush,
        )
    ],
)
spec.widget()
`

const heatBrushCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'heatmatrix',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'], color: '@transform' },
  transform: { preset: 'binning-2d', options: { binsX: 12, binsY: 12, reducer: 'count' } },
  labels: {
    axis: ['Perimeter', 'Area'],
    title: 'Brush cells',
  },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 64, right: 30, top: 50, bottom: 64 },
  events: [PlotEvent.BRUSH],
});

chart.events.on(PlotEvent.BRUSH, ({ selection }) => {
  console.clear();
  console.log('Brushed cell indices:', selection);
});
`

const heatBrushGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'heatmatrix',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    color: '@transform',
    transform: { preset: 'binning-2d', options: { binsX: 12, binsY: 12, reducer: 'count' } },
    title: 'Brush cells',
    width: 640,
    height: 360,
    events: ['brush'],
  },
}`

const heatBrushPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
brush = ak.interval("heat_brush")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Heatmatrix(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            bins_x=12,
            bins_y=12,
            reducer="count",
            title="Brush cells",
            width=640,
            height=360,
            selection=brush,
        )
    ],
)
spec.widget()
`

const axisBrushCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'parallel-coordinates',
  collection: geojson,
  attributes: { axis: ['shape_area', 'shape_leng'] },
  labels: {
    axis: ['Area', 'Perimeter'],
    title: 'Brush any axis',
  },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 60, right: 40, top: 50, bottom: 40 },
  events: [PlotEvent.BRUSH_Y],
});

chart.events.on(PlotEvent.BRUSH_Y, ({ selection, extent }) => {
  console.clear();
  console.log({ dimension: extent?.dimension ?? null, filteredIndices: selection });
});
`

const axisBrushGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'parallel-coordinates',
    axis: ['shape_area', 'shape_leng'],
    axisLabels: ['Area', 'Perimeter'],
    title: 'Brush any axis',
    width: 640,
    height: 360,
    events: ['brushY'],
  },
}`

const axisBrushPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
brush = ak.interval("axis_brush")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.ParallelCoordinates(
            source=neighborhoods,
            columns=["shape_area", "shape_leng"],
            title="Brush any axis",
            width=640,
            height=360,
            selection=brush,
        )
    ],
)
spec.widget()
`

const programmaticCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const chart = new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: { axis: ['Perimeter', 'Area'], title: 'Initial programmatic selection' },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});

chart.setSelection([0, 3, 7]);
`

const programmaticGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'scatter',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    title: 'Initial programmatic selection',
    selection: [0, 3, 7],
    width: 640,
    height: 360,
  },
}`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

# Interactivity

Charts emit interaction events when users click, hover, or brush marks. Selections are always expressed as arrays of **source feature indices** (positions in the input `collection.features`), matching the exact index space used by [`autk-map`](../autk-map/) so selections pass directly between charts and maps.

## Supported events

| Event | Trigger | Available on |
|---|---|---|
| `click` (`PlotEvent.CLICK`) | Click a mark | Bar chart, table, box plot, heat matrix, line chart |
| `hover` (`PlotEvent.HOVER`) | Point at a mark | Every chart (`autark`) |
| `brush` (`PlotEvent.BRUSH`) | Drag a 2D brush | Scatter plot, heat matrix |
| `brushX` (`PlotEvent.BRUSH_X`) | Brush horizontally | Bar chart (binned), line chart |
| `brushY` (`PlotEvent.BRUSH_Y`) | Brush vertically | Parallel coordinates |

<ApiOnly mode="js">

Declare required events in `events: [...]` and listen through `chart.events.on(event, handler)`. Every event payload carries `selection` (source feature indices); brush events also carry `extent`, and aggregated marks include `shares` with the fraction of each feature they cover.

</ApiOnly>

<ApiOnly mode="grammar">

Declare interactive events in `plot.events` (`['click']`, `['brush']`, `['brushX']`, `['brushY']`) and link them to map layers with `links: [{ source, target, layer? }]` or `mapRef`.

</ApiOnly>

<ApiOnly mode="python">

Attach a selection handle (`ak.point("name")` for clicking or `ak.interval("name")` for brushing) to a view via `selection=...`, connect it to a map layer with `ak.Link(selection, target="layer_id")`, and observe changes in Jupyter via `w.selections`.

</ApiOnly>

::: warning Enable the event you need
Events are only emitted when explicitly enabled in the plot configuration.
:::

## Click

Click selection suits bar charts and tables where the user picks a single bin, category, or row.

### Bar chart click

<ClientOnly>
  <CodePlayground :code="barClickCode" :grammar-spec="barClickGrammar" :python-code="barClickPython" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

### Table click

<ClientOnly>
  <CodePlayground :code="tableClickCode" :grammar-spec="tableClickGrammar" :python-code="tableClickPython" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

## Brush and brush extents

Scatter plots and heat matrices support rectangular 2D brushes. Brush events fire while dragging and again on release, reporting `extent.pixels` in SVG coordinates and `extent.data` with numeric `range` bounds or categorical `keys` in axis order (or `extent: null` when cleared).

### Scatter plot brush

<ClientOnly>
  <CodePlayground :code="scatterBrushCode" :grammar-spec="scatterBrushGrammar" :python-code="scatterBrushPython" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

### Heat matrix brush

<ClientOnly>
  <CodePlayground :code="heatBrushCode" :grammar-spec="heatBrushGrammar" :python-code="heatBrushPython" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

## Axis brushes

Parallel coordinates support independent vertical brushes on each axis. The emitted `selection` is the intersection of all active brushes, and `extent.dimension` identifies the brushed column.

<ClientOnly>
  <CodePlayground :code="axisBrushCode" :grammar-spec="axisBrushGrammar" :python-code="axisBrushPython" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

## Programmatic selection

Highlight specific rows by feature index on initial draw or in response to another view.

<ClientOnly>
  <CodePlayground :code="programmaticCode" :grammar-spec="programmaticGrammar" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

<ApiOnly mode="js">

Call `plot.setSelection(indices, shares?)` to highlight rows from code and `plot.setSelection([])` to clear. Read `plot.selection` for active indices and `plot.provenance` for the relation graph from source features to marks.

To mirror transient hover state without changing the active selection, enable `PlotEvent.HOVER` and call `plot.setHover(selection)` (or `plot.setHover([])` to clear). To replace the underlying data in place, call `plot.updateCollection(newGeojson)`; when unmounting, call `plot.destroy()`.

By default, aggregated marks highlight in `subset` mode (redrawing the selected share through the mark's own encoding); set `provenance: { highlight: 'boolean' }` for whole-mark highlights.

### Series-aware linked selections

`shares` is a [`SelectionShares`](/api/autk-plot/type-aliases/SelectionShares) object keyed by source feature index, holding `feature: { selectedUnits, totalUnits }` and optional `series` entries. Forward full `shares` only between plots sharing the same source-index space and series keys; pass `selection` alone to `map.setSelection()`.

</ApiOnly>

<ApiOnly mode="grammar">

Set `selection: [0, 3, 7]` on a plot to highlight those feature indices on initial draw (and mirror the highlight on any linked map layer). At runtime, host code can call `grammar.highlightOnMap(dataRef, ids, mapId?)` or `grammar.clearHighlight()` to drive selections imperatively.

</ApiOnly>

<ApiOnly mode="python">

:::info Initial selection support
[Python preview](/pyautark/#preview-examples) · Pass `selected=[0, 3]` to highlight rows at startup. Use `selection=ak.point("pick")` to name the click interaction.
:::

Inside Jupyter, brushed and clicked selections sync back to Python on `w.selections`, keyed by the selection handle's name:

```python
brush = ak.interval("area_brush")
w = spec.widget()
w.observe(lambda change: print(change["new"]), names="selections")
```

</ApiOnly>

Continue to [Composing views](./composing-views) for multi-view layouts, links, and host integration.

</div>
