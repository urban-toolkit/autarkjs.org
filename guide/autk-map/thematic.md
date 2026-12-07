---
package: autk-map
title: Thematic data
---

<script setup>
const categoricalCode = `
import {
  ColorMapDomainStrategy,
  ColorMapInterpolator
} from "@urban-toolkit/autk-core";

import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const collection = await fetch("/data/mnt_roads_categorized_proj.geojson")
  .then((res) => res.json());
map.loadCollection("roads", { collection, type: "polylines" });
map.updateRenderInfo("roads", { renderInfo: { polylinesWidth: 18 } });

map.updateColorMap("roads", {
  colorMap: {
    interpolator: ColorMapInterpolator.CAT_OBSERVABLE10,
    domainSpec: {
      type: ColorMapDomainStrategy.USER,
      params: ["primary", "secondary", "other"]
    }
  }
});

map.updateThematic("roads", {
  collection,
  property: "properties.compute.highwayGroup"
});
map.updateRenderInfo("roads", { isColorMap: true });

map.draw();
`

const categoricalGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_roads_categorized.geojson',
      outputTableName: 'roads',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'roads',
        width: 18,
        getFnv: 'compute.highwayGroup',
        colorMapInterpolator: 'schemeObservable10',
        colorMapDomain: ['primary', 'secondary', 'other'],
        catchAllCategory: 'other',
        legend: true,
      },
    ],
  },
}`

const categoricalPython = `import pyautark as ak

roads = ak.GeoJSON("roads", url="/data/mnt_roads_categorized.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[roads],
    views=[
        ak.Map(
            layers=[
                ak.Layer(roads)
                .style(width=18)
                .encode(
                    color=ak.field(
                        "compute.highwayGroup",
                        ak.Scale(type="categorical", scheme="observable10", domain=["primary", "secondary", "other"]),
                    )
                )
            ]
        )
    ],
)
spec.widget()
`

const customPaletteCode = `
import { ColorMapDomainStrategy } from "@urban-toolkit/autk-core";
import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const collection = await fetch("/data/mnt_roads_categorized_proj.geojson")
  .then((res) => res.json());
map.loadCollection("roads", { collection, type: "polylines" });
map.updateRenderInfo("roads", { renderInfo: { polylinesWidth: 18 } });

map.updateColorMap("roads", {
  colorMap: {
    type: "categorical",
    colors: ["#e11d48", "#f59e0b", "#94a3b8"],
    domainSpec: {
      type: ColorMapDomainStrategy.USER,
      params: ["primary", "secondary", "other"]
    }
  }
});

map.updateThematic("roads", {
  collection,
  property: "properties.compute.highwayGroup"
});
map.updateRenderInfo("roads", { isColorMap: true });

map.draw();
`

const customPaletteGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_roads_categorized.geojson',
      outputTableName: 'roads',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'roads',
        width: 18,
        getFnv: 'compute.highwayGroup',
        colorMapDomain: ['primary', 'secondary', 'other'],
        colorMapCategoryColors: ['#e11d48', '#f59e0b', '#94a3b8'],
        catchAllCategory: 'other',
        legend: true,
      },
    ],
  },
}`

const customPalettePython = `import pyautark as ak

roads = ak.GeoJSON("roads", url="/data/mnt_roads_categorized.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[roads],
    views=[
        ak.Map(
            layers=[
                ak.Layer(roads)
                .style(width=18)
                .encode(
                    color=ak.field(
                        "compute.highwayGroup",
                        ak.Scale(
                            type="categorical",
                            domain=["primary", "secondary", "other"],
                            colors=["#e11d48", "#f59e0b", "#94a3b8"],
                        ),
                    )
                )
            ]
        )
    ],
)
spec.widget()
`

const divergingCode = `
import {
  ColorMapDomainStrategy,
  ColorMapInterpolator
} from "@urban-toolkit/autk-core";

import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const collection = await fetch("/data/mnt_neighs_proj.geojson")
  .then((res) => res.json());
map.loadCollection("neighborhoods", { collection });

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
`

const divergingGrammar = `{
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
        normalization: { mode: 'percentile', lowerPercentile: 5, upperPercentile: 95 },
        legend: true,
      },
    ],
  },
}`

const divergingPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

spec = ak.Spec(
    data=[neighborhoods],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field(
                        "shape_area",
                        ak.Scale(scheme="rdbu", domain_strategy="percentile"),
                    )
                )
            ]
        )
    ],
)
spec.widget()
`

const spatialJoinBuildingsCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Battery Park City", "Financial District"]
  },
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads", "buildings"]
  }
});
await db.loadCsv({
  csvFileUrl: "/data/mnt_noise.csv",
  outputTableName: "noise",
  geometryColumns: true
});
await db.spatialQuery({
  tableRootName: "table_osm_buildings",
  tableJoinName: "noise",
  near: { distance: 1000 },
  groupBy: [{ column: "key", aggregateFn: "count" }]
});
await db.removeLayer("noise");

const map = new AutkMap(canvas);
await map.init();

for (const { name, type } of db.getLayersMetadata()) {
  const collection = await db.getLayer(name);
  map.loadCollection(name, { collection, type });
}

const buildings = await db.getLayer("table_osm_buildings");
map.updateThematic("table_osm_buildings", {
  collection: buildings,
  property: "properties.sjoin.count.noise"
});
map.updateRenderInfo("table_osm_buildings", { isColorMap: true });
map.draw();
`

const spatialJoinBuildingsGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Battery Park City', 'Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads', 'buildings'] },
    },
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
    {
      type: 'join',
      dataRef: 'osm_buildings',
      joinDataRef: 'noise',
      near: { distance: 1000 },
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      { dataRef: 'osm_roads' },
      { dataRef: 'osm_buildings', getFnv: 'sjoin.count.noise', legend: true },
    ],
  },
}`

const spatialJoinBuildingsPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Battery Park City", "Financial District"],
    layers=["surface", "parks", "water", "roads", "buildings"],
)
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[osm, noise],
    transforms=[
        ak.SpatialJoin(
            root=osm.layer_source("buildings"),
            join=noise,
            near=ak.Near(distance=1000),
            group_by=[ak.count("key")],
        )
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer(osm.layer_source("surface")),
                ak.Layer(osm.layer_source("parks")),
                ak.Layer(osm.layer_source("water")),
                ak.Layer(osm.layer_source("roads")),
                ak.Layer(osm.layer_source("buildings")).encode(color=ak.field("sjoin.count.noise")),
            ]
        )
    ],
)
spec.widget()
`

const spatialJoinRoadsCode = `
import { AutkDb } from "@urban-toolkit/autk-db";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();

await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Battery Park City", "Financial District"]
  },
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads"]
  }
});
await db.loadCsv({
  csvFileUrl: "/data/mnt_noise.csv",
  outputTableName: "noise",
  geometryColumns: true
});
await db.spatialQuery({
  tableRootName: "table_osm_roads",
  tableJoinName: "noise",
  near: { distance: 1000 },
  groupBy: [{ column: "key", aggregateFn: "count" }]
});
await db.removeLayer("noise");

const map = new AutkMap(canvas);
await map.init();

for (const { name, type } of db.getLayersMetadata()) {
  const collection = await db.getLayer(name);
  map.loadCollection(name, { collection, type });
}

const roads = await db.getLayer("table_osm_roads");
map.updateThematic("table_osm_roads", {
  collection: roads,
  property: "properties.sjoin.count.noise"
});
map.updateRenderInfo("table_osm_roads", { isColorMap: true });
map.draw();
`

const spatialJoinRoadsGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Battery Park City', 'Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads'] },
    },
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
      geometryColumns: { latColumnName: 'latitude', longColumnName: 'longitude' },
    },
    {
      type: 'join',
      dataRef: 'osm_roads',
      joinDataRef: 'noise',
      near: { distance: 1000 },
      groupBy: [{ column: 'key', aggregateFn: 'count' }],
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      { dataRef: 'osm_roads', getFnv: 'sjoin.count.noise', legend: true },
    ],
  },
}`

const spatialJoinRoadsPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Battery Park City", "Financial District"],
    layers=["surface", "parks", "water", "roads"],
)
noise = ak.CSV("noise", url="/data/mnt_noise.csv", geometry=ak.latlng("latitude", "longitude", coordinate_format="EPSG:4326"))

spec = ak.Spec(
    data=[osm, noise],
    transforms=[
        ak.SpatialJoin(
            root=osm.layer_source("roads"),
            join=noise,
            near=ak.Near(distance=1000),
            group_by=[ak.count("key")],
        )
    ],
    views=[
        ak.Map(
            layers=[
                ak.Layer(osm.layer_source("surface")),
                ak.Layer(osm.layer_source("parks")),
                ak.Layer(osm.layer_source("water")),
                ak.Layer(osm.layer_source("roads")).encode(color=ak.field("sjoin.count.noise")),
            ]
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

# Thematic data

Thematic rendering maps a feature attribute to color. Any value reachable through a property path can drive the color scale, whether it is an intrinsic attribute (such as parcel area), a pre-computed category (such as road class), or an aggregate attached by a spatial join in DuckDB (such as `sjoin.count.noise`).

<ApiOnly mode="js">

With `autark`, load the layer with `loadCollection()`, configure the palette and domain with `updateColorMap()`, bind the attribute path with `updateThematic()`, and enable thematic display with `updateRenderInfo(id, { isColorMap: true })`.

| Option | Description |
|---|---|
| `interpolator` | Named color scheme from `ColorMapInterpolator` (categorical, sequential, or diverging). |
| `colors` | Custom hex palette paired with `type: 'sequential' \| 'diverging' \| 'categorical'` instead of `interpolator`. |
| `domainSpec` | Value-to-color mapping strategy (`MIN_MAX`, `PERCENTILE`, or `USER`). |
| `property` | Dot-path to the feature property supplying the numeric value or category. |

</ApiOnly>

<ApiOnly mode="grammar">

With `autk-grammar`, configure thematic coloring directly on a `map.layerRefs` entry using `getFnv` and the `colorMap*` options.

| Option | Description |
|---|---|
| `getFnv` | Property path (relative to `properties`) or raster band name supplying values. |
| `colorMapInterpolator` | Named scheme (e.g. `'schemeObservable10'`, `'interpolateRdBu'`, `'interpolateBlues'`). |
| `colorMapCategoryColors` | Custom `#rrggbb` array paired 1-to-1 with `colorMapDomain` for categorical vector layers. |
| `colorMapDomain` / `colorMapRange` | Explicit category list or `[low, high]` numeric bounds. |
| `normalization` | `{ mode: 'minMax' \| 'percentile', lowerPercentile?, upperPercentile? }`. |
| `catchAllCategory` | Category entry that receives unmatched or missing categorical values. |
| `legend` | Set `true` to display the layer's color legend. |

</ApiOnly>

<ApiOnly mode="python">

With `pyautark`, bind thematic color with `ak.Layer(...).encode(color=ak.field(path, ak.Scale(...)))`.

| Parameter | Description |
|---|---|
| `type` | `'linear'`, `'quantile'`, or `'categorical'`. |
| `scheme` | Named scheme (e.g. `'observable10'`, `'rdbu'`, `'blues'`, `'inferno'`). |
| `domain` | Explicit category list (for categorical scales) or `[low, high]` numeric range. |
| `domain_strategy` | `'minMax'`, `'percentile'`, or `'user'`. |
| `colors` | Custom `#rrggbb` list paired 1-to-1 with `domain` on categorical scales (cannot be combined with `scheme`). |

</ApiOnly>

## Categorical attributes

Categorical palettes assign one distinct color per class, ideal for labels such as road classes or land-use categories. Folding raw values into a small ordered set of groups keeps the legend concise and colors stable across updates.

<ClientOnly>
  <CodePlayground :code="categoricalCode" :grammar-spec="categoricalGrammar" :python-code="categoricalPython" out="dom" :auto-run="false" />
</ClientOnly>

An explicit domain lists the classes in legend order. Without one, categories follow first-seen order.

## Custom palettes

Instead of a named scheme, you can supply your own hex colors.

<ClientOnly>
  <CodePlayground :code="customPaletteCode" :grammar-spec="customPaletteGrammar" :python-code="customPalettePython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

In `autark`, custom `colors` support sequential ramps (two or more stops), diverging scales (three stops at `[low, reference, high]`), and categorical lists following domain order. Color-coded RGB GeoTIFFs can also be decoded into classes by passing a `USER` domain of class names with one distinct source hex color per class.

</ApiOnly>

<ApiOnly :mode="['grammar', 'python']">

Custom hex palettes (`colorMapCategoryColors` / `ak.Scale(colors=...)`) pair one-to-one with categorical domains on vector layers. Custom continuous ramps are currently supported in `autark`.

</ApiOnly>

## Diverging attributes

Diverging palettes suit signed or centered quantities where a midpoint separates two regimes. Percentile normalization trims outliers so the bulk of the distribution uses the full color range.

<ClientOnly>
  <CodePlayground :code="divergingCode" :grammar-spec="divergingGrammar" :python-code="divergingPython" out="dom" :auto-run="false" />
</ClientOnly>

## Spatial joins

Spatial joins attach an aggregate from a second table to each feature of a base layer, such as counting noise complaints within 1000 m of every building or road segment and storing the result at `properties.sjoin.count.noise`.

<ClientOnly>
  <CodePlayground :code="spatialJoinBuildingsCode" :grammar-spec="spatialJoinBuildingsGrammar" :python-code="spatialJoinBuildingsPython" out="dom" :auto-run="false" />
</ClientOnly>

The same workflow applies to linear features such as roads.

<ClientOnly>
  <CodePlayground :code="spatialJoinRoadsCode" :grammar-spec="spatialJoinRoadsGrammar" :python-code="spatialJoinRoadsPython" out="dom" :auto-run="false" />
</ClientOnly>

:::tip Data alignment
Thematic values are matched back to rendered components using feature IDs when available, with a fallback to feature order. Keep stable `feature.id` values or preserve collection order across updates.
:::

</div>
