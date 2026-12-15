---
aside: true
outline: deep
package: autk-plot
title: Overview
---

<script setup>
const basicCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: {
    axis: ['Perimeter', 'Area'],
    title: 'Neighborhood area vs perimeter',
  },
  width: plot.clientWidth || 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`

const basicGrammar = `{
  data: [
    {
      type: 'geojson',
      outputTableName: 'neighborhoods',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'scatter',
    axis: ['shape_leng', 'shape_area'],
    axisLabels: ['Perimeter', 'Area'],
    title: 'Neighborhood area vs perimeter',
    width: 640,
    height: 380,
  },
}`

const basicPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Scatterplot(
            source=neighborhoods,
            x="shape_leng",
            y="shape_area",
            title="Neighborhood area vs perimeter",
            width=640,
            height=380,
        )
    ],
)
spec.widget()
`

const linkedCode = `
import { AutkMap, MapEvent } from '@urban-toolkit/autk-map';
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const map = new AutkMap(canvas);
await map.init();
map.loadCollection('neighborhoods', { collection: geojson });
map.updateRenderInfo('neighborhoods', { isClick: true, isHover: true });
map.draw();

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection: geojson,
  attributes: { axis: ['shape_area', '@transform'] },
  labels: {
    axis: ['Area range', 'Neighborhood count'],
    title: 'Neighborhood area distribution',
  },
  transform: {
    preset: 'binning-1d',
    options: { bins: 8, reducer: 'count' },
  },
  width: plot.clientWidth || 640,
  height: 360,
  margins: { left: 56, right: 20, top: 50, bottom: 64 },
  events: [PlotEvent.CLICK, PlotEvent.BRUSH_X, PlotEvent.HOVER],
});

map.events.on(MapEvent.CLICK, ({ selection }) => {
  chart.setSelection(selection);
});

map.events.on(MapEvent.HOVER, ({ selection, source }) => {
  if (source === 'pointer') chart.setHover(selection);
});

chart.events.on(PlotEvent.CLICK, ({ selection }) => {
  map.setSelection('neighborhoods', selection);
});

chart.events.on(PlotEvent.BRUSH_X, ({ selection }) => {
  map.setSelection('neighborhoods', selection);
});

chart.events.on(PlotEvent.HOVER, ({ selection }) => {
  map.setHover('neighborhoods', selection);
});
`

const linkedGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    id: 'map1',
    layerRefs: [{ dataRef: 'neighborhoods', isPick: true }],
  },
  plot: {
    id: 'area_hist',
    dataRef: 'neighborhoods',
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    axisLabels: ['Area range', 'Neighborhood count'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Neighborhood area distribution',
    width: 640,
    height: 360,
    events: ['brushX', 'click'],
  },
  links: [{ source: 'area_hist', target: 'map1', layer: 'neighborhoods' }],
  layout: { type: 'vertical', gap: 12 },
}`

const linkedPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
brush = ak.interval("area_hist")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[ak.Layer(neighborhoods, id="neighborhoods_layer")]),
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Neighborhood area distribution",
            width=640,
            height=360,
            selection=brush,
        ),
    ],
    links=[ak.Link(brush, target="neighborhoods_layer")],
    layout=ak.Layout(type="vertical", gap=12),
)
spec.widget()
`

const numericColorCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';
import { ColorMapDomainStrategy, ColorMapInterpolator } from '@urban-toolkit/autk-core';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());
const numericPlot = new AutkPlot(plot, {
  type: 'scatterplot',
  collection: neighborhoods,
  attributes: { axis: ['shape_area', 'shape_leng'], color: 'shape_area' },
  labels: { axis: ['Area', 'Perimeter'], title: 'Colored by area' },
  style: {
    colorMap: {
      interpolator: ColorMapInterpolator.SEQ_BLUES,
      domainSpec: { type: ColorMapDomainStrategy.USER, params: [0, 40000000] },
    },
  },
  ticks: { x: { format: '~s' }, y: { format: ',.0f' } },
  width: 640,
  height: 380,
});
numericPlot.setSelection([]);
`

const numericColorGrammar = `{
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
    axis: ['shape_area', 'shape_leng'],
    axisLabels: ['Area', 'Perimeter'],
    color: 'shape_area',
    colorMapInterpolator: 'interpolateBlues',
    colorMapRange: [0, 40000000],
    tickFormats: ['~s', ',.0f'],
    title: 'Colored by area',
    width: 640,
    height: 380,
  },
}`

const categoricalColorCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';
import { ColorMapDomainStrategy, ColorMapInterpolator } from '@urban-toolkit/autk-core';

const neighborhoods = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());
const districts = ['MN01', 'MN02', 'MN03', 'MN04', 'MN05'];

const categoricalPlot = new AutkPlot(plot, {
  type: 'scatterplot',
  collection: neighborhoods,
  attributes: { axis: ['shape_area', 'shape_leng'], color: 'cdta2020' },
  labels: { axis: ['Area', 'Perimeter'], title: 'Colored by community district' },
  style: {
    colorMap: {
      interpolator: ColorMapInterpolator.CAT_OBSERVABLE10,
      domainSpec: { type: ColorMapDomainStrategy.USER, params: districts },
    },
  },
  width: 640,
  height: 380,
});
categoricalPlot.setSelection([]);
`

const categoricalColorGrammar = `{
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
    axis: ['shape_area', 'shape_leng'],
    axisLabels: ['Area', 'Perimeter'],
    color: 'cdta2020',
    categoricalColorMapInterpolator: 'schemeObservable10',
    colorMapDomain: ['MN01', 'MN02', 'MN03', 'MN04', 'MN05'],
    title: 'Colored by community district',
    width: 640,
    height: 380,
  },
}`

const filterTopKCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());
const numeric = {
  ...geojson,
  features: geojson.features.map((f) => ({
    ...f,
    properties: { ...f.properties, area_km2: Number(f.properties.shape_area) / 1e7 },
  })),
};

new AutkPlot(plot, {
  type: 'barchart',
  collection: numeric,
  attributes: { axis: ['ntaname', 'area_km2'] },
  labels: { axis: ['Neighborhood', 'Area (scaled)'], title: 'Top 8 neighborhoods by area' },
  filter: { attribute: 'area_km2', op: '>', value: 0 },
  topK: { k: 8, others: true },
  width: plot.clientWidth || 640,
  height: 380,
  margins: { left: 56, right: 20, top: 50, bottom: 96 },
});
`

const manualScalesCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: {
    axis: ['Perimeter (0 to 50k)', 'Area (0 to 40M)'],
    title: 'Fixed comparison window',
  },
  scales: {
    x: { domain: [0, 50000] },
    y: { domain: [0, 40000000] },
  },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

<h1 id="autk-plot" class="package-title">autk-plot <PackageBadge pkg="autk-plot" color="8b5cf6" /></h1>

`autk-plot` is a D3-based chart library that takes a GeoJSON `FeatureCollection` (or tabular query output) and turns `feature.properties` into interactive charts. Because it shares the same feature-index model as [`autk-db`](../autk-db/) and [`autk-map`](../autk-map/), chart selections and map highlights stay in sync with no separate data-frame conversion.

The library is also extensible. Built-in plots and transforms are registered with the same public functions available to user code, so custom D3 charts inherit GeoJSON input, events, selection, and provenance tracking. See [Extending autk-plot](./extending).

**Key capabilities**

- Draw **24 chart types** from one unified interface: scatter, bubble, hexbin, parallel coordinates, bar, stacked bar, line, area, box, violin, density, ECDF, calendar, heat matrix, table, pie, donut, treemap, sunburst, waffle, sankey, radar, chord, and Pareto.
- Prepare data with **12 transform presets** (binning, box stats, density, flows, hierarchy, fold, and more) with reducers, time resolutions, filters, and top-K.
- **Link views** in both directions so clicks, hovers, and brushes in a chart highlight the matching features on a map, including partial shares for aggregated marks.
- Style with **numeric and categorical color maps**, axis tick formats, custom domains, and margins.
- **Extend** with custom D3 charts and transforms through the public registry.

## Installation

<ApiTabs>
  <template #js>

```bash
npm install @urban-toolkit/autk-plot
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

## Basic usage

Charts read attributes straight from `feature.properties` by key name.

<ClientOnly>
  <CodePlayground :code="basicCode" :grammar-spec="basicGrammar" :python-code="basicPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Linked map and plot

This example loads the neighborhood layer into a map and a binned area histogram. Click or brush a bar to highlight every neighborhood inside that range on the map, or click a polygon on the map to highlight its bin in the chart.

<ClientOnly>
  <CodePlayground :code="linkedCode" :grammar-spec="linkedGrammar" :python-code="linkedPython" out="dom" :auto-run="false" :canvas-height="380" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

## Colors and axis formatting

Charts map a property to colors using either a numeric ramp or a categorical palette, and share the same domain strategies as [`autk-map`](../autk-map/thematic) so equal values receive identical colors across linked maps and charts.

### Numeric color scale and tick formats

<ClientOnly>
  <CodePlayground :code="numericColorCode" :grammar-spec="numericColorGrammar" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

<ApiOnly mode="js">

Configure `style.colorMap` with `interpolator` and `domainSpec` (`MIN_MAX`, `PERCENTILE` with `params: [5, 95]`, or `USER` with explicit bounds). Format axes with `ticks: { x: { format: '~s' }, y: { format: ',.0f' } }` using [D3 format strings](https://d3js.org/d3-format) (optional `count` suggests tick density). Use `style.columnFormats` for tables, `ticks.dimensions` for parallel coordinates, and `style.radius` (`0` hides point marks while keeping data brushable) for point-bearing charts.

</ApiOnly>

<ApiOnly mode="grammar">

Set `color` with `colorMapInterpolator` (any `interpolate*` scheme, defaulting to `'interpolateReds'`), `colorMapRange: [low, high]` or `normalization: { mode: 'percentile', lowerPercentile, upperPercentile }`, and `tickFormats: [xFmt, yFmt]` (defaulting to `['~s', '~s']`). Use `markColor` and `highlightColor` (`'#rrggbb'`) to override the page-wide default and selection colors across all plots in a spec.

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `color` to choose the data field and `scale` to configure its palette and domain. Use `tick_formats` for D3 format strings and `axis_labels` for titles.
:::

</ApiOnly>

### Categorical color scale

<ClientOnly>
  <CodePlayground :code="categoricalColorCode" :grammar-spec="categoricalColorGrammar" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

<ApiOnly mode="js">

Supply a categorical interpolator (such as `ColorMapInterpolator.CAT_OBSERVABLE10`) and an ordered `USER` category list in `domainSpec.params`.

</ApiOnly>

<ApiOnly mode="grammar">

Use `categoricalColorMapInterpolator` (any `scheme*` scheme, defaulting to `'schemeObservable10'`) and `colorMapDomain` to fix category order. Categories omitted from `colorMapDomain` render in the default `markColor`.

</ApiOnly>

## Manual scale domains

Plots infer axis domains from the data by default. Override specific channels with `scales` when you need a fixed display window or a shared comparison scale across views.

<ClientOnly>
  <CodePlayground :code="manualScalesCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

<ApiOnly :mode="['grammar', 'python']">

:::info autk-grammar and pyautark support
[Python preview](/pyautark/#preview-examples) · Pass `scales={"x": [0, 10], "y": [0, 50]}` to `ak.Scatterplot` to compare plots on fixed axes. See [linked plots](/pyautark/#link-two-plots-directly).
:::

</ApiOnly>

Numeric domains require two finite, increasing bounds; marks outside the window are clipped visually without altering underlying statistics or provenance. Categorical domains take an ordered list of raw string keys (missing categories reserve empty slots; omitted categories are not drawn). For bubble charts, `scales.size.domain` must be nonnegative, and for parallel coordinates, configure `scales.dimensions[field].domain`.

## Filtering and top-K

Pre-transform filtering keeps only source features matching one or more conditions (`==`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `not-in`), while `topK` retains the `k` largest rendered rows after transforms (with `others: true` gathering the rest into an `"Others"` bar). Excluded rows leave no provenance entry, so selections still map back to exact source indices.

<ClientOnly>
  <CodePlayground :code="filterTopKCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

<ApiOnly :mode="['grammar', 'python']">

:::info autk-grammar and pyautark support
[Python preview](/pyautark/#preview-examples) · Use `filter={"attribute": "amount", "op": ">", "value": 0}` on a bar chart to exclude nonpositive amounts. Add `top_k={"k": 5, "others": "Rest"}` to group the remaining categories after the first five.
:::

</ApiOnly>

Continue to [Chart types](./chart-types) for the full catalog of marks and manual scale domains.

</div>
