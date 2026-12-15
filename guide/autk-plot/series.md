---
aside: true
outline: deep
package: autk-plot
title: Series
apis: [js]
---

<script setup>
const barsCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';
import { ColorMapDomainStrategy } from '@urban-toolkit/autk-core';

const observations = [
  ['North', 'Before', 80], ['North', 'After', 125],
  ['South', 'Before', 100], ['South', 'After', 150],
];
const collection = {
  type: 'FeatureCollection',
  features: observations.map(([district, period, trips]) => ({
    type: 'Feature',
    geometry: null,
    properties: { district, period, trips },
  })),
};

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection,
  attributes: { axis: ['district', 'trips'], series: 'period' },
  labels: { axis: ['District', 'Trips'], title: 'Before and after' },
  width: 'auto',
  height: 380,
  scales: { x: { domain: ['North', 'South'] }, y: { domain: [0, 200] } },
  style: {
    colorMap: {
      type: 'categorical',
      colors: ['#2563eb', '#d97706'],
      domainSpec: { type: ColorMapDomainStrategy.USER, params: ['Before', 'After'] },
    },
  },
  events: [PlotEvent.CLICK],
});

chart.events.on(PlotEvent.CLICK, ({ selection, shares }) => {
  console.clear();
  console.log({ selection, shares });
});
`

const linesCode = `
import { AutkPlot, PlotEvent } from '@urban-toolkit/autk-plot';

const collection = {
  type: 'FeatureCollection',
  features: [
    {
      scenario: 'Baseline',
      monthly: [
        { timestamp: '2025-01', value: 10 },
        { timestamp: '2025-02', value: 20 },
        { timestamp: '2025-03', value: 15 },
      ],
    },
    {
      scenario: 'Proposal',
      monthly: [
        { timestamp: '2025-01', value: 14 },
        { timestamp: '2025-02', value: 18 },
        { timestamp: '2025-03', value: 24 },
      ],
    },
  ].map((properties) => ({ type: 'Feature', geometry: null, properties })),
};

const chart = new AutkPlot(plot, {
  type: 'linechart',
  collection,
  attributes: { axis: ['monthly'], series: 'scenario' },
  transform: { preset: 'reduce-series', options: { reducer: 'avg' } },
  labels: { axis: ['Month', 'Value'], title: 'Compare scenarios' },
  width: 'auto',
  height: 380,
  scales: { x: { domain: ['2025-01', '2025-02', '2025-03'] }, y: { domain: [0, 30] } },
  events: [PlotEvent.CLICK, PlotEvent.BRUSH_X],
});

for (const event of [PlotEvent.CLICK, PlotEvent.BRUSH_X]) {
  chart.events.on(event, ({ selection, shares }) => {
    console.clear();
    console.log({ selection, shares });
  });
}
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

# Series

[Python preview](/pyautark/#preview-examples) · Pass `group_by="period"` to `ak.Barchart` to group bars, or `group_by="scenario"` to `ak.Timeseries` to separate monthly series. The [Python example](https://github.com/urban-toolkit/pyautark/blob/9261e2052e88743be2fe176fb385e203a43da1b5/examples/python/plot_options.py) combines grouped bars with fixed domains.

Compare groups on shared scales with `attributes.series`. A series is an encoding on the existing collection rather than a second dataset, so source-feature selection and provenance stay intact across linked views.

## Grouped bars, scatterplots, and bubbles

Set `attributes.series` to a property containing nonempty string keys. Scatter, bubble, and bar charts draw each group with categorical colors and a legend. Filtering keeps each group's original color and bar slot.

<ClientOnly>
  <CodePlayground :code="barsCode" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

Grouped bars need at most one finite, nonnegative value per `(category, series)` pair. Missing pairs leave empty slots; duplicate pairs raise an error. Use a [manual domain](./#manual-scale-domains) only when a fixed display domain is needed.

For scatterplots use `attributes: { axis: ['distance', 'fare'], series: 'dayType' }`; for bubbles also provide the size field in `attributes.axis[2]`.

::: warning Series constraints
Do not combine `attributes.series` with `attributes.color` or `topK`. In series mode, transforms are supported only by line charts using `reduce-series`. To override series colors, supply a categorical `style.colorMap` whose explicit domain includes every source series key, including filtered-out groups.
:::

## Grouped line charts

Use `attributes.series` with `transform: { preset: 'reduce-series' }` to reduce each group's arrays independently and draw one path per group. All groups share the union of observed bucket keys, and `scales.x.domain` can fix their order or reserve absent buckets.

<ClientOnly>
  <CodePlayground :code="linesCode" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

Each scenario in this example provides an observation for every displayed month, so both paths are continuous and directly comparable. A missing bucket breaks a path and its linked highlight rather than inserting a zero. Click a point or brush horizontally to inspect the source feature indices and [`shares`](./interactivity#series-aware-linked-selections) in the console.

See [Annotations](./annotations) to overlay fixed and statistical reference marks on grouped charts, and [Extending](./extending#series-and-reference-marks) for registered-chart hooks.

</div>
