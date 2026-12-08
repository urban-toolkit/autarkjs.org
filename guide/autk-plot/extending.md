---
package: autk-plot
title: Extending
---

<script setup>
const registeredPlotCode = `
import * as d3 from 'd3';
import { AutkPlot, PlotEvent, registerPlot, unregisterPlot } from '@urban-toolkit/autk-plot';

const geojson = await fetch('/data/mnt_neighs_proj.geojson').then((res) => res.json());

// Remove the previous definition when rerunning this editable example.
unregisterPlot('dots-demo');
registerPlot({
  name: 'dots-demo',
  draw({ group, rows, value, width, height, axisX, axisY }) {
    const x = d3.scaleLinear(d3.extent(rows, (row) => Number(value(row, 0))), [0, width]);
    const y = d3.scaleLinear(d3.extent(rows, (row) => Number(value(row, 1))), [height, 0]);
    axisX(d3.axisBottom(x));
    axisY(d3.axisLeft(y));
    group.selectAll('circle').data(rows).join('circle')
      .attr('class', 'autkMark')
      .attr('cx', (row) => x(Number(value(row, 0))))
      .attr('cy', (row) => y(Number(value(row, 1))))
      .attr('r', 4);
  },
});

const chart = new AutkPlot(plot, {
  type: 'registered',
  plot: 'dots-demo',
  collection: geojson,
  attributes: { axis: ['shape_leng', 'shape_area'] },
  labels: { axis: ['Perimeter', 'Area'], title: 'A chart written in plain D3' },
  width: plot.clientWidth || 640,
  height: 380,
  events: [PlotEvent.BRUSH],
});

chart.events.on(PlotEvent.BRUSH, ({ selection }) => {
  console.clear();
  console.log(selection.length + ' neighborhoods brushed');
});
`

const registeredTransformCode = `
import {
  AutkPlot,
  PlotEvent,
  binnedProvenance,
  collectBuckets,
  indexedBins,
  registerTransform,
  unregisterTransform,
} from '@urban-toolkit/autk-plot';

const names = ['Chelsea', 'Chinatown', 'Harlem', 'Hamilton Heights', 'Inwood'];
const collection = {
  type: 'FeatureCollection',
  features: names.map((name) => ({
    type: 'Feature',
    geometry: null,
    properties: { name },
  })),
};

// Replace our definition when rerunning this editable example.
unregisterTransform('by-initial');
registerTransform({
  name: 'by-initial',
  shape: 'category-value',
  run(rows, options, columns) {
    const buckets = collectBuckets({
      rows,
      reducer: 'count',
      bucketOf: (row) => String(row[columns[0]] ?? '').charAt(0) || null,
    });
    const keys = buckets.map((bucket) => bucket.key);
    return {
      rows: buckets.map((bucket) => ({ label: bucket.key, value: bucket.value, autkIds: bucket.autkIds })),
      provenance: binnedProvenance({
        rows,
        buckets,
        bins: indexedBins(keys, keys, 'initials'),
        binLabel: 'initials',
        rowKeys: keys,
        reducer: 'count',
      }),
    };
  },
});

const chart = new AutkPlot(plot, {
  type: 'barchart',
  collection,
  attributes: { axis: ['name', '@transform'] },
  transform: { preset: 'registered', name: 'by-initial' },
  labels: { axis: ['Initial', 'Neighborhood count'], title: 'Neighborhoods by initial' },
  width: 'auto',
  height: 360,
  ticks: { y: { format: 'd', count: 2 } },
  events: [PlotEvent.CLICK],
});

chart.events.on(PlotEvent.CLICK, ({ selection }) => {
  console.clear();
  console.log(selection.map((index) => names[index]).join(', '));
});
`

const checkContractCode = `
import { checkPlotReport, checkTransformReport, registeredPlot, registeredTransform } from '@urban-toolkit/autk-plot';

const plotReport = checkPlotReport(registeredPlot('barchart'));
const transformReport = checkTransformReport(registeredTransform('binning-1d'));

console.log('barchart contract:', { ok: plotReport.ok, checks: plotReport.checks?.length ?? 0 });
console.log('binning-1d contract:', { ok: transformReport.ok, checks: transformReport.checks?.length ?? 0 });
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="package-page">

# Extending autk-plot

<ApiOnly :mode="['grammar', 'python']">

:::info autk-grammar and pyautark support
Registering custom D3 charts (`registerPlot`) and transforms (`registerTransform`) is currently available in `autark` and will be added to `autk-grammar` and `pyautark` in a future release.
:::

</ApiOnly>

All 24 built-in plots and 12 built-in transforms are registered through the same public functions available to your code, and executed by the same engine. Call `registeredPlot('barchart')` or `registeredTransform('fold')` to inspect any frozen built-in definition as a reference implementation.

Built-in names are reserved, so choose a unique name for custom definitions.

## Registering a chart

A custom chart is plain D3 code. `draw` receives the rendered rows and an SVG group; bind the rows themselves to selectable marks and give them the class `autkMark` so selection, linking, and highlighting come automatically from the engine.

<ClientOnly>
  <CodePlayground :code="registeredPlotCode" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 400 }]" />
</ClientOnly>

Beyond `group` and `rows`, the drawing context provides:

| Member | Purpose |
|---|---|
| `value(row, i)` | Reads the i-th field of `attributes.axis`, including nested paths (`'sjoin.count.noise'`). |
| `axisX(axis)` / `axisY(axis)` | Draws an axis labeled with its field (pass a field index or custom text). |
| `format(i)` / `hasFormat(i)` | The axis's configured number format, or the default SI/decimal convention. |
| `tickCount(i)` | The requested tick count for that axis. |
| `legend(...)` | Places a legend inside the drawing context. |
| `html` | Container for HTML marks such as a table body. |
| `interactive` | Whether the configuration enables any `events`. |

Only `name` and `draw` are required. Optional fields declare accepted transforms and reducers (`transforms`, `requiresTransform`, `reducers`), highlight modes (`highlight`), configuration defaults and validation (`defaults`, `validate`), and non-color mark styling (`markStyle`).

## Series and reference marks

Registered Cartesian plots can opt in with `series: true` or `annotations: 'reference'`. In series mode, `draw` receives `seriesGroups` containing `{ key, color, rows }` for every source group, and `color(row)` resolves the series encoding. Call `visibleRows?.(includes)` when a categorical display domain omits rows so the legend omits hidden groups.

The annotation preset reads scales passed to `axisX` and `axisY`. When tick positions differ from mark positions, call `setAnnotationAxis?.(side, mapping)`; call `setAnnotationSeriesPoint?.(lookup)` for grouped line callouts, and `setAnnotationObservations?.({ axes: ['x', 'y'], rows })` to enable statistical annotations. See [`PlotDrawContext`](/api/autk-plot/type-aliases/PlotDrawContext) for hook signatures.

## Registering a transform

A transform turns one row per feature into the rows a chart draws, returning both `rows` and a `provenance` relation graph so selections travel in both directions.

This example groups five neighborhood names by their initial letter and counts each group. Click **C** after running to see `Chelsea, Chinatown` logged in the console.

<ClientOnly>
  <CodePlayground :code="registeredTransformCode" out="both" :auto-run="false" :render-canvas="false" :mounts="[{ name: 'plot', height: 380 }]" />
</ClientOnly>

The row `shape` (`category-value`, `series`, `hierarchy`, `flows`, and eight others) determines which charts can read the transform output. Invoke a registered transform with `{ preset: 'registered', name }`.

## Checking a definition

`checkPlot` and `checkTransform` verify the drawing and provenance contracts before shipping a definition, while `checkPlotReport` and `checkTransformReport` return the structured report without throwing.

<ClientOnly>
  <CodePlayground :code="checkContractCode" out="console" :auto-run="false" />
</ClientOnly>

`treeOf(rows)` builds a hierarchy from flat rows for treemap and sunburst charts, and `PlotStyle` exposes shared default and highlight style helpers. See [`PlotDefinition`](/api/autk-plot/type-aliases/PlotDefinition) and [`ContractReport`](/api/autk-plot/type-aliases/ContractReport) in the API Reference.

</div>
