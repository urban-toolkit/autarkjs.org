---
aside: true
outline: deep
package: autk-plot
title: Chart types
---

<script setup>
const scatterCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: { title: 'Neighborhood area vs perimeter' },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`

const scatterGrammar = `{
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
    title: 'Neighborhood area vs perimeter',
    width: 640,
    height: 380,
    margins: { left: 64, right: 30, top: 50, bottom: 56 },
  },
}`

const scatterPython = `import pyautark as ak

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
            margins={"left": 64, "right": 30, "top": 50, "bottom": 56},
        )
    ],
)
spec.widget()
`

const parallelCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'parallel-coordinates',
  collection: geojson,
  attributes: { axis: ['shape_area', 'shape_leng'] },
  labels: { title: 'Neighborhood metrics' },
  width: 640,
  height: 380,
  margins: { left: 60, right: 40, top: 50, bottom: 40 },
});
`

const parallelGrammar = `{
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
    title: 'Neighborhood metrics',
    width: 640,
    height: 380,
    margins: { left: 60, right: 40, top: 50, bottom: 40 },
  },
}`

const parallelPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.ParallelCoordinates(
            source=neighborhoods,
            columns=["shape_area", "shape_leng"],
            title="Neighborhood metrics",
            width=640,
            height=380,
            margins={"left": 60, "right": 40, "top": 50, "bottom": 40},
        )
    ],
)
spec.widget()
`

const bubbleCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());
const withCompactness = {
  ...geojson,
  features: geojson.features.map((f) => {
    const area = Number(f.properties.shape_area);
    const perim = Number(f.properties.shape_leng);
    return {
      ...f,
      properties: { ...f.properties, compactness: (4 * Math.PI * area) / (perim * perim) },
    };
  }),
};

new AutkPlot(plot, {
  type: 'bubble',
  collection: withCompactness,
  attributes: { axis: ['shape_leng', 'shape_area', 'compactness'] },
  labels: { axis: ['Perimeter', 'Area', 'Compactness'], title: 'Area, perimeter, and compactness' },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`

const hexbinCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'hexbin',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'], color: '@transform' },
  transform: { preset: 'binning-hex' },
  labels: { axis: ['Perimeter', 'Area'], title: 'Hexbin density of neighborhoods' },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`

const densityCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

new AutkPlot(plot, {
  type: 'density',
  collection: geojson,
  attributes: { axis: ['shape_area', '@transform'] },
  transform: { preset: 'density' },
  labels: { axis: ['Area', 'Density'], title: 'Kernel density of neighborhood area' },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});
`

const donutCode = `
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
  type: 'donut',
  collection: numeric,
  attributes: { axis: ['ntaname', 'area_km2'] },
  labels: { title: 'Largest neighborhoods share of area' },
  topK: { k: 6, others: true },
  width: 640,
  height: 380,
});
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

# Chart types

Autark supports more than twenty chart types for exploring urban attributes directly from GeoJSON collections. Scatter plots, parallel coordinates, bubble charts, and donut charts work directly on raw rows, whereas bar charts (with `sort` or `binning-1d`), line charts (`reduce-series` or `binning-events`), tables (`sort`), and heat matrices (`binning-2d`) are typically paired with a pre-render transform and are covered with live examples in [Transformations](./transformations).

Charts without `events` are static: they render, show tooltips, and display selections coming from other views, without selecting or brushing on their own.

## Scatter plot

A scatter plot maps two numeric properties to the X and Y axes, making it ideal for exploring correlations and brushing rectangular subsets.

<ClientOnly>
  <CodePlayground :code="scatterCode" :grammar-spec="scatterGrammar" :python-code="scatterPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Parallel coordinates

Parallel coordinates plot multiple numeric attributes simultaneously. Each feature is drawn as a polyline crossing every vertical axis at its value, and each axis can be brushed independently.

<ClientOnly>
  <CodePlayground :code="parallelCode" :grammar-spec="parallelGrammar" :python-code="parallelPython" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Bubble chart

A bubble chart extends a scatter plot with a third numeric property mapped to circle radius (`attributes.axis[2]`).

<ClientOnly>
  <CodePlayground :code="bubbleCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Hexbin

A hexbin chart aggregates dense 2D point clouds into hexagonal bins using the `binning-hex` transform, coloring each cell by the reduced count or statistic.

<ClientOnly>
  <CodePlayground :code="hexbinCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Density plot

A density plot estimates a smooth kernel density curve over a single numeric attribute via the `density` transform.

<ClientOnly>
  <CodePlayground :code="densityCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

## Donut chart

A donut chart compares parts of a whole from a categorical label and a nonnegative numeric value, pairing naturally with `topK` and `others: true`.

<ClientOnly>
  <CodePlayground :code="donutCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

<ApiOnly :mode="['grammar', 'python']">

:::info autk-grammar and pyautark support
[Python preview](/pyautark/#preview-examples) · The preview adds `bubble`, `hexbin`, `boxplot`, `density`, `pie` and `donut`. See the [Python chart examples](https://github.com/urban-toolkit/pyautark/blob/9261e2052e88743be2fe176fb385e203a43da1b5/examples/python/chart_families.py).
:::

</ApiOnly>

## Available chart types

<ApiOnly mode="js">

- **Relationships**: `scatterplot`, `bubble`, `hexbin`, `parallel-coordinates`, `chord`
- **Comparisons**: `barchart`, `stackedbar`, `linechart`, `areachart`, `pareto`
- **Distributions**: `barchart` (with `binning-1d`), `boxplot`, `violin`, `density`, `ecdf`
- **Time**: `calendar`, `linechart` (with `binning-events` or `reduce-series`)
- **Composition**: `pie`, `donut`, `treemap`, `sunburst`, `waffle`, `sankey`, `radar`
- **Inspection**: `table`, `heatmatrix`
- **Custom**: `registered` (see [Extending autk-plot](./extending))

</ApiOnly>

<ApiOnly mode="grammar">

- **Relationships**: `'scatter'`, `'parallel-coordinates'`
- **Comparisons and distributions**: `'bar'` (categorical or `binning-1d` histogram)
- **Time**: `'linechart'` / `'line'` (with `binning-events` or `reduce-series`)
- **Inspection**: `'table'`, `'heatmatrix'` (with `binning-2d`)

</ApiOnly>

<ApiOnly mode="python">

- **Relationships**: `ak.Scatterplot`, `ak.ParallelCoordinates`
- **Comparisons and distributions**: `ak.Barchart`, `ak.Histogram`
- **Time**: `ak.Timeseries`, `ak.EventSeries`
- **Inspection**: `ak.Table`, `ak.Heatmatrix`

</ApiOnly>

Continue to [Transformations](./transformations) for binning, sorting, and time-series aggregation.

</div>
