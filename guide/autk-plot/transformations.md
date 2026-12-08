---
aside: true
outline: deep
package: autk-plot
title: Transformations
---

<script setup>
const barCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'barchart',
  collection: geojson,
  attributes: { axis: ['shape_area', '@transform'] },
  labels: {
    axis: ['Area range', 'Neighborhood count'],
    title: 'Neighborhood area histogram',
  },
  transform: {
    preset: 'binning-1d',
    options: { bins: 8, reducer: 'count' },
  },
  width: plot.clientWidth || 640,
  height: 380,
  margins: { left: 56, right: 20, top: 50, bottom: 64 },
});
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
    axisLabels: ['Area range', 'Neighborhood count'],
    transform: { preset: 'binning-1d', options: { bins: 8, reducer: 'count' } },
    title: 'Neighborhood area histogram',
    width: 640,
    height: 380,
  },
}`

const barPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Histogram(
            source=neighborhoods,
            x="shape_area",
            bins=8,
            title="Neighborhood area histogram",
            width=640,
            height=380,
        )
    ],
)
spec.widget()
`

const lineCode = `
import { AutkDb } from '@urban-toolkit/autk-db';
import { AutkPlot } from '@urban-toolkit/autk-plot';

const db = new AutkDb();
await db.init();
await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
  sourceCrs: 'EPSG:4326',
});
await db.loadCsv({
  csvFileUrl: '/data/noise_manhattan_clean.csv',
  outputTableName: 'noise',
  geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
  sourceCrs: 'EPSG:4326',
});
await db.spatialJoin({
  tableRootName: 'neighborhoods',
  tableJoinName: 'noise',
  spatialPredicate: 'INTERSECT',
  groupBy: [{ selectColumns: [{ columnName: 'date', aggregateFn: 'collect' }] }],
});

const joined = await db.getLayer('neighborhoods');
new AutkPlot(plot, {
  type: 'linechart',
  collection: joined,
  attributes: { axis: ['sjoin.collect.noise', '@transform'] },
  labels: {
    axis: ['Date', 'Complaints'],
    title: 'Daily noise complaints in Manhattan',
  },
  transform: {
    preset: 'binning-events',
    options: { timestamp: 'date', resolution: 'day', reducer: 'count' },
  },
  width: plot.clientWidth || 640,
  height: 380,
  margins: { left: 56, right: 24, top: 50, bottom: 96 },
});
`

const lineGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'csv',
      csvFileUrl: '/data/noise_manhattan_clean.csv',
      outputTableName: 'noise',
      geometryColumns: {
        latColumnName: 'latitude',
        longColumnName: 'longitude',
        coordinateFormat: 'EPSG:4326',
      },
    },
    {
      type: 'join',
      dataRef: 'neighborhoods',
      joinDataRef: 'noise',
      spatialPredicate: 'INTERSECT',
      groupBy: [{ column: 'date', aggregateFn: 'collect' }],
    },
  ],
  plot: {
    dataRef: 'neighborhoods',
    mark: 'linechart',
    axis: ['sjoin.collect.noise', '@transform'],
    axisLabels: ['Date', 'Complaints'],
    transform: {
      preset: 'binning-events',
      options: { timestamp: 'date', resolution: 'day', reducer: 'count' },
    },
    title: 'Daily noise complaints in Manhattan',
    width: 640,
    height: 380,
    margins: { left: 56, right: 24, top: 50, bottom: 96 },
  },
}`

const linePython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
noise = ak.CSV(
    "noise",
    url="/data/noise_manhattan_clean.csv",
    geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"),
)

spec = ak.Spec(
    data=[neighborhoods, noise],
    transforms=[
        ak.SpatialJoin(
            root=neighborhoods,
            join=noise,
            group_by=[ak.collect("date")],
        )
    ],
    views=[
        ak.EventSeries(
            source=neighborhoods,
            events="sjoin.collect.noise",
            timestamp="date",
            resolution="day",
            reducer="count",
            title="Daily noise complaints in Manhattan",
            width=640,
            height=380,
            margins={"left": 56, "right": 24, "top": 50, "bottom": 96},
        )
    ],
)
spec.widget()
`

const tableCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'table',
  collection: geojson,
  attributes: { axis: ['ntaname', 'shape_area', 'shape_leng'] },
  labels: {
    axis: ['Neighborhood', 'Area', 'Perimeter'],
    title: 'Neighborhoods sorted by area',
  },
  transform: {
    preset: 'sort',
    options: { column: 'shape_area', direction: 'desc' },
  },
  width: plot.clientWidth || 640,
  height: 380,
});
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
    axisLabels: ['Neighborhood', 'Area', 'Perimeter'],
    transform: { preset: 'sort', options: { column: 'shape_area', direction: 'desc' } },
    title: 'Neighborhoods sorted by area',
    width: 640,
    height: 380,
  },
}`

const tablePython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Table(
            source=neighborhoods,
            columns=["ntaname", "shape_area", "shape_leng"],
            sort={"column": "shape_area", "direction": "desc"},
            width=640,
            height=380,
        )
    ],
)
spec.widget()
`

const heatCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'heatmatrix',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'], color: '@transform' },
  labels: {
    axis: ['Perimeter', 'Area'],
    title: '2D density of neighborhood metrics',
  },
  transform: {
    preset: 'binning-2d',
    options: { binsX: 12, binsY: 12, reducer: 'count' },
  },
  width: plot.clientWidth || 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 64 },
});
`

const heatGrammar = `{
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
    title: '2D density of neighborhood metrics',
    width: 640,
    height: 380,
  },
}`

const heatPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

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
            title="2D density of neighborhood metrics",
            width=640,
            height=380,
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
</style>

<div class="package-page">

# Transformations

Plots can pre-process a collection before rendering through a `transform` step. Transforms bin numeric attributes, sort rows, bucket timestamped event arrays, and reduce time series without mutating the source dataset, while keeping provenance links intact so selections map back to source features.

## The `@transform` placeholder

Most presets write a derived value into a channel marked with `'@transform'`:

- For `binning-1d`, `binning-events`, and `reduce-series`, place `'@transform'` in the second axis slot.
- For `binning-2d`, place `'@transform'` in the `color` channel.
- `sort` reorders existing rows and does not use `'@transform'`.

<ApiOnly mode="python">

In `pyautark`, high-level builders (`ak.Histogram`, `ak.EventSeries`, `ak.Timeseries`, `ak.Heatmatrix`, and `ak.Table(..., sort=...)`) generate the underlying `transform` and `'@transform'` bindings automatically.

</ApiOnly>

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

All twelve presets are registered through the same public API as user-defined transforms. See [Extending autk-plot](./extending).

## Bar chart

Pair a bar chart with `binning-1d` to turn a numeric attribute into a histogram where each bar represents a range and its height shows how many features fall inside it.

<ClientOnly>
  <CodePlayground :code="barCode" :grammar-spec="barGrammar" :python-code="barPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Line chart

Line charts connect sequential numeric values over time. The example below collects noise complaint dates per neighborhood via a spatial join and buckets them by day with `binning-events`.

<ClientOnly>
  <CodePlayground :code="lineCode" :grammar-spec="lineGrammar" :python-code="linePython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

::: tip From raw events vs pre-aggregated series
Use `binning-events` when each feature holds raw event objects with timestamps. If your data is already aggregated into `{ timestamp, value }` series arrays, use `reduce-series` instead.
:::

## Table

Tables display raw feature properties and pair naturally with `sort` to rank records by any numeric or text column.

<ClientOnly>
  <CodePlayground :code="tableCode" :grammar-spec="tableGrammar" :python-code="tablePython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Heat matrix

A heat matrix pairs two numeric attributes with `binning-2d`, coloring each grid cell by the configured reducer.

<ClientOnly>
  <CodePlayground :code="heatCode" :grammar-spec="heatGrammar" :python-code="heatPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Reducers and resolutions

Supported reducers are `count`, `sum`, `avg`, `min`, and `max`. For `binning-events`, `resolution` accepts `hour`, `day`, `weekday`, `monthday`, `month` (default), or `year`. `weekday` groups by day of the week and `monthday` groups by day of the month rather than a calendar date.

`binning-1d` preserves empty numeric ranges (value `0`) so histograms do not skip gaps. Missing or non-finite values go into a trailing `unknown` bin.

::: tip Transform results are ephemeral
The original collection is never modified. Transforms produce an internal derived table plus provenance relations so selections travel accurately between aggregated marks and raw features.
:::

Continue to [Interactivity](./interactivity) to wire clicks, brushes, hovers, and linked selections.

</div>
