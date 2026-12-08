---
package: autk-compute
title: Property computation
---

<script setup>
const multiColCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();
await db.loadGeojson({
  geojsonFileUrl: "/data/mnt_neighs.geojson",
  outputTableName: "neighborhoods",
});

const compute = new AutkComputeEngine();
const result = await compute.gpgpuPipeline({
  collection: await db.getLayer("neighborhoods"),
  variableMapping: { area: "shape_area", perimeter: "shape_leng" },
  outputColumns: ["compactness", "areaKm2"],
  wgslBody: \`
    var out: array<f32, 2>;
    out[0] = (4.0 * 3.1415927 * area) / (perimeter * perimeter);
    out[1] = area / 1000000.0;
    return out;
  \`,
});

console.log("neighborhoods: " + result.features.length + " features");
console.log(result.features.slice(0, 3).map((f) => f.properties));
`;

const multiColGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  compute: [
    {
      dataRef: 'neighborhoods',
      attributes: { area: 'shape_area', perimeter: 'shape_leng' },
      outputColumns: ['compactness', 'areaKm2'],
      wgslFunction: [
        'var out: array<f32, 2>;',
        'out[0] = (4.0 * 3.1415927 * area) / (perimeter * perimeter);',
        'out[1] = area / 1000000.0;',
        'return out;',
      ],
    },
  ],
}`

const multiColPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

metrics = ak.Compute.gpgpu(
    source=neighborhoods,
    variable_mapping={"area": "shape_area", "perimeter": "shape_leng"},
    output_columns=["compactness", "areaKm2"],
    wgsl_body=[
        "var out: array<f32, 2>;",
        "out[0] = (4.0 * 3.1415927 * area) / (perimeter * perimeter);",
        "out[1] = area / 1000000.0;",
        "return out;",
    ],
)

spec = ak.Spec(
    data=[neighborhoods],
    transforms=[metrics],
    views=[ak.Map(layers=[ak.Layer(neighborhoods)])],
)
spec.widget()
`

const geometryComputeCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();
await db.loadGeojson({
  geojsonFileUrl: "/data/mnt_roads_categorized.geojson",
  outputTableName: "roads",
});

const compute = new AutkComputeEngine();
const result = await compute.gpgpuPipeline({
  collection: await db.getLayer("roads"),
  variableMapping: { road: "geometry" },
  uniforms: { scale: 0.001 },
  resultField: "lengthKm",
  wgslBody: \`
    var total = 0.0;
    for (var n = road.index; n < road.next; n++) {
      let line = road_node(n);
      if (line.kind != 3u) { continue; }
      for (var i = line.pointStart; i + 1u < line.pointEnd; i++) {
        total += distance(road_points[i].xy, road_points[i + 1u].xy);
      }
    }
    return total * scale;
  \`,
});

console.log("roads: " + result.features.length + " features");
console.log(result.features.slice(0, 3).map((f) => f.properties));
`;

const geometryComputeGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_roads_categorized.geojson',
      outputTableName: 'roads',
      coordinateFormat: 'EPSG:4326',
    },
  ],
  compute: [
    {
      dataRef: 'roads',
      attributes: { road: 'geometry' },
      uniforms: { scale: 0.001 },
      outputColumnName: 'lengthKm',
      wgslFunction: [
        'var total = 0.0;',
        'for (var n = road.index; n < road.next; n++) {',
        '  let line = road_node(n);',
        '  if (line.kind != 3u) { continue; }',
        '  for (var i = line.pointStart; i + 1u < line.pointEnd; i++) {',
        '    total += distance(road_points[i].xy, road_points[i + 1u].xy);',
        '  }',
        '}',
        'return total * scale;',
      ],
    },
  ],
}`

const geometryComputePython = `import pyautark as ak

roads = ak.GeoJSON("roads", url="/data/mnt_roads_categorized.geojson", coordinate_format="EPSG:4326")

length_km = ak.Compute.gpgpu(
    source=roads,
    variable_mapping={"road": "geometry"},
    uniforms={"scale": 0.001},
    result_field="lengthKm",
    wgsl_body=[
        "var total = 0.0;",
        "for (var n = road.index; n < road.next; n++) {",
        "  let line = road_node(n);",
        "  if (line.kind != 3u) { continue; }",
        "  for (var i = line.pointStart; i + 1u < line.pointEnd; i++) {",
        "    total += distance(road_points[i].xy, road_points[i + 1u].xy);",
        "  }",
        "}",
        "return total * scale;",
    ],
)

spec = ak.Spec(
    data=[roads],
    transforms=[length_km],
    views=[ak.Map(layers=[ak.Layer(roads)])],
)
spec.widget()
`

const roadsCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { AutkDb } from "@urban-toolkit/autk-db";
import { ColorMapDomainStrategy } from "@urban-toolkit/autk-core";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  queryArea: {
    geocodeArea: "New York",
    areas: ["Battery Park City", "Financial District"],
  },
  outputTableName: "osm",
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads"],
  },
});

const compute = new AutkComputeEngine();
const roads = await db.getLayer("osm_roads");
const enrichedRoads = await compute.gpgpuPipeline({
  collection: roads,
  variableMapping: { lanes: "lanes" },
  resultField: "laneCountSafe",
  wgslBody: "if (lanes <= 0.0) { return 1.0; } return lanes;",
});

const map = new AutkMap(canvas);
await map.init();
for (const layer of db.getLayersMetadata()) {
  const collection = layer.name === "osm_roads"
    ? enrichedRoads
    : await db.getLayer(layer.name);
  map.loadCollection(layer.name, { collection, type: layer.type });
  if (layer.type === "roads") {
    map.updateRenderInfo(layer.name, { renderInfo: { polylinesWidth: 18 } });
  }
}

map.updateColorMap("osm_roads", {
  colorMap: { domainSpec: { type: ColorMapDomainStrategy.MIN_MAX } },
});
map.updateThematic("osm_roads", {
  collection: enrichedRoads,
  property: "properties.compute.laneCountSafe",
});
map.updateRenderInfo("osm_roads", { isColorMap: true });
map.draw();
`;

const roadsGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Battery Park City', 'Financial District'] },
      autoLoadLayers: { layers: ['surface', 'parks', 'water', 'roads'] },
    },
  ],
  compute: [
    {
      dataRef: 'osm_roads',
      attributes: { lanes: 'lanes' },
      outputColumnName: 'laneCountSafe',
      wgslFunction: 'if (lanes <= 0.0) { return 1.0; } return lanes;',
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_parks' },
      { dataRef: 'osm_water' },
      {
        dataRef: 'osm_roads',
        width: 18,
        getFnv: 'compute.laneCountSafe',
        legend: true,
      },
    ],
  },
}`

const roadsPython = `import pyautark as ak

osm = ak.OSM(
    "osm",
    pbf_file_url="/data/lower_mnt.osm.pbf",
    area="New York",
    areas=["Battery Park City", "Financial District"],
    layers=["surface", "parks", "water", "roads"],
)

lane_count = ak.Compute.gpgpu(
    source=osm.layer_source("roads"),
    variable_mapping={"lanes": "lanes"},
    result_field="laneCountSafe",
    wgsl_body="if (lanes <= 0.0) { return 1.0; } return lanes;",
)

spec = ak.Spec(
    data=[osm],
    transforms=[lane_count],
    views=[
        ak.Map(
            layers=[
                ak.Layer(osm.layer_source("surface")),
                ak.Layer(osm.layer_source("parks")),
                ak.Layer(osm.layer_source("water")),
                ak.Layer(osm.layer_source("roads"))
                .style(width=18)
                .encode(color=ak.field("compute.laneCountSafe")),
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

.package-page table th:first-child,
.package-page table td:first-child {
  width: 24%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Property computation

Property computation runs a custom WGSL function in parallel over every feature of a collection and writes the derived values under `feature.properties.compute`. Use it to compute compactness, weighted indices, geometry-derived metrics, or custom formulas over large feature sets.

## Inputs and parameters

Every mapped scalar attribute is passed into WGSL as `f32` (missing numeric values fall back to `0`). Paths without a leading `properties.`, `geometry.`, or `id` prefix are resolved inside `feature.properties` automatically, including dotted spatial-join keys such as `sjoin.avg.lst.band_1`.

<ApiOnly mode="js">

Call `compute.gpgpuPipeline()` with a GeoJSON `collection` (not mutated; a new collection is returned), a `variableMapping` binding WGSL variable names to property paths or `'geometry'`, a `wgslBody` returning `f32` or `array<f32, N>`, and either `resultField` (single output) or `outputColumns` (multiple outputs). You can also declare per-feature `attributeArrays` / `attributeMatrices` and shared read-only `uniforms`, `uniformArrays`, and `uniformMatrices`.

</ApiOnly>

<ApiOnly mode="grammar">

Add an entry to `compute` naming `dataRef`, `attributes` (binding WGSL variables to property paths or `'geometry'`), `wgslFunction`, and `outputColumnName` or `outputColumns`. Optionally set `outputTableName` and `layerType` to write into a new table, `writeBack: true` to persist results in `autk-db` for later `after: 'compute'` steps, and `attributeArrays`, `attributeMatrices`, `uniforms`, `uniformArrays`, or `uniformMatrices` for richer inputs.

</ApiOnly>

<ApiOnly mode="python">

Create a pass with `ak.Compute.gpgpu()`, passing `source`, `variable_mapping`, `wgsl_body`, and either `result_field` or `output_columns`. Optionally provide `output` and `layer_type` to write a new table, along with `attribute_arrays`, `attribute_matrices`, `uniforms`, `uniform_arrays`, or `uniform_matrices`.

</ApiOnly>

## Multiple output columns

To derive several values in a single GPU dispatch, return `array<f32, N>` instead of a single `f32`. The example below computes both `compactness` and `areaKm2` for every neighborhood in one pass.

<ClientOnly>
  <CodePlayground :code="multiColCode" :grammar-spec="multiColGrammar" :python-code="multiColPython" out="console" :auto-run="false" />
</ClientOnly>

## Geometry, arrays, and uniforms

Bind a feature's geometry by mapping a variable to `'geometry'` (Autark infers the topology binding automatically; do not add it to array or matrix declarations). Each component node exposes `kind` (for example `3u` for `LineString`) and `pointStart`/`pointEnd` slices into `<name>_points`, so separate parts never invent connecting edges.

<ClientOnly>
  <CodePlayground :code="geometryComputeCode" :grammar-spec="geometryComputeGrammar" :python-code="geometryComputePython" out="console" :auto-run="false" />
</ClientOnly>

For fixed-length per-feature arrays, read `name[index]` up to `name_length`. For row-major matrices (`rows: number | 'auto'`, `cols: number`), read `name[row * name_cols + col]` with `name_rows` and `name_cols`. Global `uniformArrays` and `uniformMatrices` are read-only storage bindings shared across all features; invalid dimensions or GPU errors reject the dispatch cleanly instead of returning zeroed output.

<ApiOnly mode="grammar">

In `autk-grammar`, `uniforms` and `uniformMatrices` entries can also read values directly from another layer via `{ fromFeature: { dataRef, index?, path } }` (either a single feature by `index` or batched across all features of that layer).

</ApiOnly>

## OSM road example

This example loads Lower Manhattan OSM roads, normalizes missing lane counts in WGSL, and colors the road network by the computed value.

<ClientOnly>
  <CodePlayground :code="roadsCode" :grammar-spec="roadsGrammar" :python-code="roadsPython" out="dom" :auto-run="false" />
</ClientOnly>

</div>
