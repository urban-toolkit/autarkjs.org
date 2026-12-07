---
aside: true
outline: deep
package: autk-plot
title: Transformations
---

<script setup>
const barCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot'

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json())

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection: geojson,
  attributes: { axis: ['shape_area', '@transform'] },
  labels: {
    axis: ['Area range', 'Neighborhood count'],
    title: 'Neighborhood area histogram',
  },
  transform: {
    preset: 'binning-1d',
    options: { bins: 12, reducer: 'count' },
  },
  width: plot.clientWidth || 900,
  height: 420,
  margins: { left: 56, right: 20, top: 50, bottom: 64 },
})
`

const lineCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot'

setStatus('Loading daily noise data...')
const collection = await fetch('/data/noise_daily.json').then((res) => res.json())
clearStatus()

const chart = new AutkPlot(plot, {
  type: 'linechart',
  collection,
  attributes: { axis: ['series', '@transform'] },
  labels: {
    axis: ['Date', 'Complaints'],
    title: 'Daily noise complaints in Manhattan',
  },
  transform: {
    preset: 'reduce-series',
    options: { timestamp: 'timestamp', value: 'value', reducer: 'avg' },
  },
  width: plot.clientWidth || 900,
  height: 420,
  margins: { left: 56, right: 30, top: 50, bottom: 84 },
})
`

const tableCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot'

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json())

const chart = new AutkPlot(plot, {
  type: 'table',
  collection: geojson,
  attributes: { axis: ['cdta2020', 'shape_area', 'shape_leng'] },
  labels: {
    axis: ['District', 'Area', 'Perimeter'],
    title: 'Neighborhoods sorted by area',
  },
  transform: {
    preset: 'sort',
    options: { column: 'shape_area', direction: 'desc' },
  },
  width: plot.clientWidth || 900,
  height: 420,
})
`

const heatCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot'

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json())

const chart = new AutkPlot(plot, {
  type: 'heatmatrix',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'], color: '@transform' },
  labels: {
    axis: ['Perimeter', 'Area'],
    title: '2D density of neighborhood metrics',
  },
  transform: {
    preset: 'binning-2d',
    options: { binsX: 16, binsY: 16, reducer: 'count' },
  },
  width: plot.clientWidth || 900,
  height: 420,
  margins: { left: 64, right: 30, top: 50, bottom: 64 },
})
`
const barGrammar = `{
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
    mark: 'bar',
    axis: ['shape_area', '@transform'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Neighborhood area histogram',
    width: 600,
  },
}`

const barPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Histogram(source=neighborhoods, x="shape_area", bins=8, title="Neighborhood area histogram", width=600)
    ],
)
spec.widget()
`

const tableGrammar = `{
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
    width: 600,
  },
}`

const tablePython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Table(source=neighborhoods, columns=["ntaname", "shape_area", "shape_leng"], width=600)
    ],
)
spec.widget()
`
</script>

# Transformations

`AutkPlot` can pre-process a `FeatureCollection` before rendering through the `transform` config. Transforms let you bin, sort, aggregate arrays, and reduce time series without leaving the charting API.

This page shows the chart types that are most useful with a transform: bar charts, line charts, tables, and heat matrices. Scatter plots and parallel coordinates, which work directly on the input GeoJSON, are covered in the [Overview](./).

## The `@transform` placeholder

Most presets require you to mark where the computed result should appear:

- For `binning-1d`, put `'@transform'` in `attributes.axis[1]`.
- For `binning-2d`, put `'@transform'` in `attributes.color`.
- For `binning-events` and `reduce-series`, put `'@transform'` in `attributes.axis[1]`.

`sort` is the exception: it reorders the original rows and does not use `'@transform'`.

## Transform presets

| Preset | Purpose | Output channel | Typical chart |
|---|---|---|---|
| `sort` | Reorder rows by a column | none | Bar chart, table |
| `binning-1d` | Group a numeric attribute into bins | `axis[1]` | Bar chart, histogram |
| `binning-2d` | Group two numeric attributes into a grid | `color` | Heat matrix |
| `binning-hex` | Group two numeric attributes into hexagons | `color` | Hexbin |
| `binning-events` | Bucket event arrays by time | `axis[1]` | Line chart, calendar |
| `reduce-series` | Reduce series arrays by timestamp | `axis[1]` | Line chart |
| `box-stats` | Compute quartiles and whiskers | `axis[1]` | Box plot, violin |
| `density` | Estimate a kernel density | `axis[1]` | Density plot |
| `cumulative` | Accumulate a numeric column | `axis[1]` | Pareto, ECDF |
| `flows` | Turn source/target columns into links | `color` | Sankey, chord |
| `hierarchy` | Build a parent/child tree | none | Treemap, sunburst |
| `fold` | Reshape several columns into long rows | `color` | Stacked bar, area chart |

All twelve presets are registered through the same public API as user-defined transforms, and `registered` runs one you added yourself. See [Extending autk-plot](./extending).

## Bar chart

A bar chart expects a categorical first axis and a numeric second axis. Pair it with `binning-1d` to turn a numeric attribute into a histogram: each bar becomes an area range, and the height shows how many features fall inside it.

<ClientOnly>
  <CodePlayground :code="barCode" :grammar-spec="barGrammar" :python-code="barPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 420 }]" />
</ClientOnly>

::: tip Sorted bars
Use the `sort` transform with `attributes: { axis: ['cdta2020', 'shape_area'] }` when you want to rank categorical bars by value instead of binning a numeric attribute.
:::

## Line chart

Line charts connect sequential numeric values. The example below loads a pre-aggregated file where each feature holds a `series` array of daily noise-complaint counts, then uses `reduce-series` to render the line.

<ClientOnly>
  <CodePlayground :code="lineCode" out="dom" :auto-run="true" :render-canvas="false" :mounts="[{ name: 'plot', height: 420 }]" />
</ClientOnly>

::: tip From raw events to a series
If you start from raw event rows, use `binning-events` to bucket them into a daily series. If you already aggregated the data, store it as a `series` array and use `reduce-series` as shown here.
:::

## Table

The table chart displays raw feature properties. Adding a `sort` transform orders the rows by any column, which is often more useful than the original GeoJSON order.

<ClientOnly>
  <CodePlayground :code="tableCode" :grammar-spec="tableGrammar" :python-code="tablePython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 420 }]" />
</ClientOnly>

## Heat matrix

A heat matrix requires `binning-2d`. Two numeric attributes define the grid, and the reducer determines the color of each cell.

<ClientOnly>
  <CodePlayground :code="heatCode" out="dom" :auto-run="true" :render-canvas="false" :mounts="[{ name: 'plot', height: 420 }]" />
</ClientOnly>

## Reducers and resolutions

Supported reducers are `count`, `sum`, `avg`, `min`, and `max`. For `binning-events`, `resolution` can be `hour`, `day`, `weekday`, `monthday`, `month`, or `year` (default: `month`). `weekday` groups by day of the week, and `monthday` groups by day of the month, rather than by a complete calendar date. `week`, `minute`, and `second` are not supported.

`binning-1d` keeps empty numeric ranges (value `0`, no ids), so a histogram does not skip gaps. An internal edge belongs to the bin it opens, and the maximum belongs to the final bin. Missing and non-finite numeric values go into an `unknown` bin after the numeric ranges, and bins stay readable as fractions of a feature when a selection covers part of a bin.

Axis labels use SI prefixes from one up and decimals under one, so `0.5` does not become `500m`. Set `ticks.x.format` or `ticks.y.format` only when you want a different convention.

::: tip Transform results are ephemeral
The original `collection` is not modified. The transform produces an internal derived table used only for rendering, plus the provenance relations that let a selection travel between aggregated and raw views. Call `updateCollection` if you need to change the source data.
:::

## Reducing several series independently

For a line chart, add `attributes.series` alongside the array field, for example `attributes: { axis: ['monthly'], series: 'scenario' }`, and keep `transform: { preset: 'reduce-series', options: { reducer: 'avg' } }`. Each group is reduced separately on a shared bucket axis; missing buckets break paths rather than becoming zero. `scales.x.domain` can fix the bucket order or reserve absent buckets. Other transforms are not supported in series mode.

See [Grouped line charts](./series-and-annotations#grouped-line-charts) for a runnable example with a missing month and a series-point annotation.

## Next steps

- [Overview](./) — scatter plots and parallel coordinates, plus a linked map + plot example.
- [Interactivity](./interactivity) — add click and brush events.
- [`PlotTransformConfig`](../api/autk-plot/type-aliases/PlotTransformConfig.md) — full API reference.
