---
aside: true
outline: deep
package: autk-plot
title: Annotations
apis: [js]
---

<script setup>
const fixedAnnotationsCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const observations = [
  ['North', 80],
  ['South', 125],
  ['East', 150],
  ['West', 95],
];
const collection = {
  type: 'FeatureCollection',
  features: observations.map(([district, trips]) => ({
    type: 'Feature',
    geometry: null,
    properties: { district, trips },
  })),
};

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection,
  attributes: { axis: ['district', 'trips'] },
  labels: { axis: ['District', 'Trips'], title: 'Target range and threshold' },
  scales: { y: { domain: [0, 180] } },
  width: 640,
  height: 360,
});

chart.setAnnotations([
  { id: 'target-band', type: 'band', y: [100, 135], label: 'Target band' },
  { id: 'goal-line', type: 'line', y: 120, label: 'Goal (120)' },
]);
`

const statsAnnotationsCode = `
import { AutkPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

const scatter = new AutkPlot(plot, {
  type: 'scatterplot',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: { axis: ['Perimeter', 'Area'], title: 'Mean, centroid, and linear fit' },
  width: 640,
  height: 380,
  margins: { left: 64, right: 30, top: 50, bottom: 56 },
});

scatter.setAnnotations([
  { id: 'average', type: 'line', y: 'mean', label: 'Mean area' },
  { id: 'centroid', type: 'point', x: 'mean', y: 'mean', label: 'Centroid' },
  { id: 'trend', type: 'line', fit: 'linear', label: 'Linear fit' },
]);
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

# Annotations

[Python preview](/pyautark/#preview-examples) · The [linked scatterplot](/pyautark/#link-two-plots-directly) uses `annotations` to fit a line. Add `{"id": "center", "type": "point", "x": "mean", "y": "mean"}` to the same list to mark the centroid.

Add reference lines, bands, points, and statistical summaries to scatter, bubble, bar, and line charts with `chart.setAnnotations(list)`. Reference marks do not extend automatic domains, select data, or contribute to provenance.

## Fixed reference marks

Each annotation requires a unique, nonempty `id`, with optional `label` and CSS `color`:

- `line`: set exactly one of `x` or `y` (for example `{ id: 'goal', type: 'line', y: 120 }`).
- `point`: set both `x` and `y` (or `series` and raw `x` bucket key on a grouped line chart so it follows the transformed point in the series color).
- `band`: set a two-value interval on `x` or `y` (for example `{ id: 'range', type: 'band', y: [100, 135] }`).

<ClientOnly>
  <CodePlayground :code="fixedAnnotationsCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

Use numbers on numeric axes and raw, unformatted keys on category or bucket axes. Calling `setAnnotations()` replaces the full list without redrawing data; `setAnnotations([])` clears it.

## Statistical references

Use `'min'`, `'max'`, or `'mean'` in place of a numeric line or point coordinate, or `{ type: 'line', fit: 'linear' }` for a least-squares trend line. Scatter and bubble charts support both axes; bar and line charts support Y only.

<ClientOnly>
  <CodePlayground :code="statsAnnotationsCode" out="dom" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

Statistics pool finite observations across series **after filtering and transforms, before manual display windows**. A single-axis statistic uses all finite values on that axis, whereas a centroid or linear fit uses complete X/Y pairs only.

See [Extending](./extending#series-and-reference-marks) for registered-chart hooks, [`PlotAnnotation`](/api/autk-plot/type-aliases/PlotAnnotation) for the full type definition, and the gallery studies [Manhattan’s noise rhythms](/gallery/examples/p10), [Two airports, one destination](/gallery/examples/p11), and [Same route, different ride](/gallery/examples/p12).

</div>
