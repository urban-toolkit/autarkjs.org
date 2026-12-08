---
package: autk-map
title: Styling
---

<script setup>
const mapStyleCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Financial District"]
  },
  outputTableName: "table_osm",
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads", "buildings"]
  }
});

const map = new AutkMap(canvas);
await map.init();

map.style.setPredefinedStyle("google");

for (const layer of db.getLayersMetadata()) {
  const collection = await db.getLayer(layer.name);
  map.loadCollection(layer.name, { collection, type: layer.type });
}
map.draw();
`;

const mapStyleGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    style: 'google',
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      { dataRef: 'osm_roads' },
      { dataRef: 'osm_buildings' },
    ],
  },
}`

const mapStylePython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[
        ak.Map(
            style="google",
            layers=[ak.Layer(osm.layer_source(l)) for l in osm.layers],
        )
    ],
)
spec.widget()
`

const opacityCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Financial District"]
  },
  outputTableName: "table_osm",
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads", "buildings"]
  }
});

const map = new AutkMap(canvas);
await map.init();

for (const layer of db.getLayersMetadata()) {
  const collection = await db.getLayer(layer.name);
  map.loadCollection(layer.name, { collection, type: layer.type });
  if (layer.type === 'roads') {
    map.updateRenderInfo(layer.name, { renderInfo: { polylinesWidth: 18 } });
  }
}

map.updateRenderInfo("table_osm_buildings", { opacity: 0.45 });
map.draw();
`;

const opacityGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      { dataRef: 'osm_roads', width: 18 },
      { dataRef: 'osm_buildings', opacity: 0.45 },
    ],
  },
}`

const opacityPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)

spec = ak.Spec(
    data=[osm],
    views=[
        ak.Map(layers=[
            ak.Layer("osm_surface"),
            ak.Layer("osm_parks"),
            ak.Layer("osm_water"),
            ak.Layer("osm_roads").style(width=18),
            ak.Layer("osm_buildings").style(opacity=0.45),
        ])
    ],
)
spec.widget()
`

const colorMapCode = `
import { AutkMap } from "@urban-toolkit/autk-map";
import {
  ColorMapDomainStrategy,
  ColorMapInterpolator
} from "@urban-toolkit/autk-core";

const map = new AutkMap(canvas);
await map.init();

const collection = await fetch("/data/mnt_neighs_proj.geojson")
  .then((res) => res.json());

map.loadCollection("neighborhoods", {
  collection,
  type: "polygons"
});

// The palette and the data source are configured separately.
map.updateColorMap("neighborhoods", {
  colorMap: {
    interpolator: ColorMapInterpolator.DIV_RED_BLUE,
    domainSpec: { type: ColorMapDomainStrategy.PERCENTILE }
  }
});
map.updateThematic("neighborhoods", {
  collection,
  property: "properties.shape_area"
});
map.updateRenderInfo("neighborhoods", { isColorMap: true });

map.draw();
`;

const colorMapGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'neighborhoods',
        getFnv: 'shape_area',
        colorMapInterpolator: 'interpolateRdBu',
        normalization: { mode: 'percentile' },
        legend: true,
      },
    ],
  },
}`

const colorMapPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(layers=[
            ak.Layer(neighborhoods).encode(
                color=ak.field(
                    "shape_area",
                    ak.Scale(scheme="rdbu", domain_strategy="percentile"),
                )
            )
        ])
    ],
)
spec.widget()
`
</script>

<style scoped>
.package-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.package-page > p:first-of-type {
  font-size: 1.05em;
}

.package-page table th:first-child,
.package-page table td:first-child {
  width: 24%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Styling

Styling in Autark operates at two levels. A **base map style** defines the semantic color palette for physical and generic layers, while **layer render state** overrides per-layer settings such as opacity, visibility, line width, point radius, borders, and thematic color scales.

## Base map styles

Built-in presets (`google`, `apple`, `light`, `dark`, `osm`, and `default`) provide quick semantic baselines for the same urban scene. General-purpose presets derive muted generic polygon, line, and point colors from their surface color to keep contrast clear without changing the data.

<ClientOnly>
  <CodePlayground :code="mapStyleCode" :grammar-spec="mapStyleGrammar" :python-code="mapStylePython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Each [`AutkMap`](/api/autk-map/classes/AutkMap) owns its own [`MapStyle`](/api/autk-map/classes/MapStyle) instance on `map.style`. Call `map.style.setPredefinedStyle(name)` for a preset, or `map.style.setCustomStyle(colors)` for a complete custom semantic palette.

</ApiOnly>

<ApiOnly mode="grammar">

Set map-level style and color options directly on a `map` entry.

| Option | Description |
|---|---|
| `style` | Built-in preset name (`'google'`, `'apple'`, `'light'`, `'dark'`, `'osm'`, or `'default'`). |
| `highlightColor` | `#rrggbb` color used for picked features (defaults to `'#5dade2'`). |
| `invalidValueColor` | `#rrggbb` color used for missing or out-of-domain thematic values (defaults to `'#ffffff'`). |

</ApiOnly>

<ApiOnly mode="python">

Pass `style="google"` (or any preset name) to `ak.Map(...)`.

</ApiOnly>

## Layer render state

Per-layer render state controls opacity, visibility, line widths, point radii, polygon borders, picking, and thematic display without reloading geometry. Line widths and point radii are measured in **projected workspace units (not pixels)**, with defaults of `64` for point radius and `12` for generic polyline width.

The example below widens the road network to `18` meters and lowers building opacity to `0.45` while keeping the rest of the base map unchanged.

<ClientOnly>
  <CodePlayground :code="opacityCode" :grammar-spec="opacityGrammar" :python-code="opacityPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Call [`map.updateRenderInfo(layerId, patch)`](/api/autk-map/classes/AutkMap#updaterenderinfo) to update any combination of render-state flags on an existing layer.

| Option | Description |
|---|---|
| `opacity` | Layer opacity from `0` to `1`. |
| `isSkip` | Hides the layer without removing it. |
| `isClick` | Enables or disables click selection for the layer. |
| `isHover` | Enables or disables pointer hover for the layer. |
| `isColorMap` | Turns thematic coloring on or off for the layer. |
| `showBorders` | Shows or hides polygon outlines without rebuilding geometry. |
| `pointSize` | Per-layer point radius in projected units (default `64`). |
| `polylinesWidth` | Full line or road width in projected units (default `12`); overrides road category widths. |

</ApiOnly>

<ApiOnly mode="grammar">

Configure per-layer render state directly on each entry in `map.layerRefs`.

| Option | Description |
|---|---|
| `color` | Static `#rrggbb` fill or line color. |
| `opacity` | Layer opacity from `0` to `1`. |
| `isSkip` | Hides the layer initially (can still be toggled in the layer menu). |
| `isPick` | Enables or disables interactive picking for the layer. |
| `isColorMap` | Turns thematic coloring on or off (enabled automatically when `getFnv` is set). |
| `stroke` | Polygon border color (`#rrggbb`) or `false` to hide borders. |
| `pointSize` | Point radius in projected units (default `64`). |
| `width` / `widthBy` | Constant line width in projected units, or a property name for data-driven widths. |

</ApiOnly>

<ApiOnly mode="python">

Configure per-layer render state on `ak.Layer(...)` using `visible` and `.style(...)`.

| Option | Description |
|---|---|
| `visible` | Set `visible=False` on `ak.Layer(...)` to load the layer hidden. |
| `.style(color=...)` | Static `#rrggbb` fill or line color. |
| `.style(opacity=...)` | Layer opacity from `0` to `1`. |
| `.style(strokeColor=...)` | Polygon border color (`#rrggbb`). |
| `.style(size=...)` | Point radius in projected units (default `64`). |
| `.style(width=...)` | Full line or road width in projected units (default `12`). |

</ApiOnly>

## Color-map configuration

Thematic rendering pairs a data attribute with a color scale. Sequential palettes fit one-directional quantities such as counts or density, while diverging palettes highlight values around a midpoint.

<ClientOnly>
  <CodePlayground :code="colorMapCode" :grammar-spec="colorMapGrammar" :python-code="colorMapPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

In `autark`, [`updateThematic()`](/api/autk-map/classes/AutkMap#updatethematic) binds the property path while [`updateColorMap()`](/api/autk-map/classes/AutkMap#updatecolormap) configures the palette and domain strategy, and `updateRenderInfo(id, { isColorMap: true })` activates thematic rendering.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, set `getFnv`, `colorMapInterpolator`, optional `normalization`, and `legend: true` on the `layerRefs` entry.

</ApiOnly>

<ApiOnly mode="python">

In `pyautark`, call `.encode(color=ak.field(column, ak.Scale(scheme=..., domain_strategy=...)))` on `ak.Layer(...)`.

</ApiOnly>

For the full thematic workflow, continue to [Thematic data](./thematic).

:::tip Layer controls in the hamburger menu
With the default `showUi`, the hamburger menu cycles the interaction layer through **Interaction only**, **Hover**, **Click**, and **Hover + Click**, and toggles thematic display. Legends stay at the bottom right and move above the credits when space is tight.
:::

</div>
