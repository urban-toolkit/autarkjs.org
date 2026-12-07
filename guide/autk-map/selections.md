---
package: autk-map
title: Selections
outline: deep
---

<script setup>
const editorCode = `
import { AutkMap, MapEvent } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs.geojson').then((response) => response.json());
const map = new AutkMap(canvas, {
  showUi: { menu: true, legend: false, selection: true },
});
await map.init();
map.loadCollection('neighborhoods', { collection: neighborhoods, sourceCrs: 'EPSG:4326' });
map.fitBounds();

const group = map.createNamedSelection('My regions', '#126a82');
group.addPlace({
  kind: 'region',
  ring: [
    [-74.025, 40.700], [-74.000, 40.700], [-74.000, 40.720],
    [-74.025, 40.720], [-74.025, 40.700],
  ],
});

map.events.on(MapEvent.NAMED_SELECTION, ({ active, selections }) => {
  console.clear();
  console.log({
    active: active?.name,
    groups: selections.map((selection) => ({
      name: selection.name,
      places: selection.places.length,
      flows: selection.flows.length,
    })),
  });
});

map.draw();
`

const uiOptionsCode = `
import { AutkMap } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs.geojson').then((r) => r.json());
const map = new AutkMap(canvas, {
  showUi: { menu: true, legend: false, selection: true },
});
await map.init();
map.loadCollection('neighborhoods', { collection: neighborhoods, sourceCrs: 'EPSG:4326' });
map.fitBounds();

map.updateUi({ legend: true });
console.log(map.uiConfig);
map.draw();
`

const programmaticCode = `
import { AutkMap } from '@urban-toolkit/autk-map';

const neighborhoods = await fetch('/data/mnt_neighs.geojson').then((r) => r.json());
const map = new AutkMap(canvas, {
  showUi: { menu: true, legend: false, selection: true },
});
await map.init();
map.loadCollection('neighborhoods', { collection: neighborhoods, sourceCrs: 'EPSG:4326' });
map.fitBounds();

const lowerManhattan = {
  kind: 'region',
  ring: [
    [-74.022, 40.701], [-74.000, 40.701], [-74.000, 40.718],
    [-74.022, 40.718], [-74.022, 40.701],
  ],
};
const midtown = {
  kind: 'region',
  ring: [
    [-73.998, 40.748], [-73.972, 40.748], [-73.972, 40.765],
    [-73.998, 40.765], [-73.998, 40.748],
  ],
};

const group = map.createNamedSelection('Commute', '#126a82');
group.addPlace(lowerManhattan);
group.addPlace(midtown);
group.addFlow({
  from: lowerManhattan,
  to: midtown,
  a: [-74.011, 40.710],
  b: [-73.985, 40.756],
});

console.log({ group: group.name, places: group.places.length, flows: group.flows.length });
map.draw();
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 30%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Selections

<ApiOnly :mode="['grammar', 'python']">

:::info Availability
The native region editor and `RegionDrawer` are currently available in `autark` only and will be added to `autk-grammar` and `pyautark` in a future release. Today, `autk-grammar` supports feature picking (`isPick: true`), `pickedComps`, and `links`, while `pyautark` supports `ak.Link()` and Jupyter widget traits (`w.pick`, `w.picked`, `w.hidden`).
:::

</ApiOnly>

Ordinary [click and hover interactions](./interactions) use zero-based component indices in one loaded collection. A [`NamedSelection`](/api/autk-core/classes/NamedSelection) instead groups semantic feature IDs, geographic regions, and directed flows under a name and color, and can be compiled into DuckDB predicates through [Named selections](../autk-db/named-selections).

## Region editor

Enable `selection` in `showUi` to display the built-in region editor. Run the example, choose **Polygon** or **Rectangle** to draw a region, add a second region and connect them with **Flow Arrow**, or use **Move**, **Undo**, and **Delete** to edit. Updates appear in the console below the map.

<ClientOnly>
  <CodePlayground :code="editorCode" out="both" :auto-run="false" :canvas-height="480" />
</ClientOnly>

The native overlay follows the map's view and terrain, and named selection events do not replace ordinary click or hover events.

## UI options

<ClientOnly>
  <CodePlayground :code="uiOptionsCode" out="both" :auto-run="false" />
</ClientOnly>

| Setting | Behavior |
|---|---|
| `showUi: true` (default) | Menu and legend enabled; selection editor disabled. |
| `showUi: false` | All optional controls disabled; credits remain visible. |
| `showUi: { ... }` | Only explicitly `true` keys are enabled; omitted keys are `false`. |
| `updateUi({ ... })` | Patches only supplied keys, preserving the others. |
| `updateUi(true)` / `updateUi(false)` | Restores the boolean presets above. |

`map.showUi` reports whether any optional control is enabled, while `map.uiConfig` reports each element individually. Hiding controls never disables programmatic APIs.

## Programmatic selection

You can also create and populate selection groups directly from code without drawing by hand. The example below registers two WGS84 regions and connects them with a directed flow arrow.

<ClientOnly>
  <CodePlayground :code="programmaticCode" out="both" :auto-run="false" :canvas-height="460" />
</ClientOnly>

Manage groups with `createNamedSelection()`, `addNamedSelection()`, `setActiveNamedSelection()`, and `removeNamedSelection()`, and update their contents with `addPlace()`, `addFlow()`, `moveRegion()`, `removePlace()`, `undo()`, and `clear()`. Regions are always closed WGS84 `[longitude, latitude]` rings, and feature places use semantic string or numeric IDs.

</div>
