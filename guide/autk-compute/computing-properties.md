---
package: autk-compute
title: Property computation
---

<script setup>
const compactnessCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { ColorMapInterpolator } from "@urban-toolkit/autk-core";
import { AutkMap } from "@urban-toolkit/autk-map";

const compute = new AutkComputeEngine();
const map = new AutkMap(canvas);
await map.init();

const neighborhoods = await fetch("/data/mnt_neighs_proj.geojson").then((res) => res.json());
const enriched = await compute.gpgpuPipeline({
  collection: neighborhoods,
  variableMapping: {
    area: "shape_area",
    perimeter: "shape_leng"
  },
  resultField: "compactness",
  wgslBody: "return (4.0 * 3.1415927 * area) / (perimeter * perimeter);"
});

map.loadCollection("neighborhoods", {
  collection: enriched,
  type: "polygons"
});
map.updateColorMap("neighborhoods", {
  colorMap: {
    interpolator: ColorMapInterpolator.SEQ_BLUES
  }
});
map.updateThematic("neighborhoods", {
  collection: enriched,
  property: "properties.compute.compactness"
});
map.updateRenderInfo("neighborhoods", { isColorMap: true });
map.draw();
`;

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
    areas: ["Battery Park City", "Financial District"]
  },
  outputTableName: "table_osm",
  autoLoadLayers: {
    layers: ["surface", "parks", "water", "roads"]
  }
});

const compute = new AutkComputeEngine();
const roads = await db.getLayer("table_osm_roads");
const enrichedRoads = await compute.gpgpuPipeline({
  collection: roads,
  variableMapping: {
    lanes: "lanes"
  },
  resultField: "laneCountSafe",
  wgslBody: "if (lanes <= 0.0) { return 1.0; } return lanes;"
});

const map = new AutkMap(canvas);
await map.init();
for (const layer of db.getLayersMetadata()) {
  const collection = layer.name === "table_osm_roads"
    ? enrichedRoads
    : await db.getLayer(layer.name);
  map.loadCollection(layer.name, { collection, type: layer.type });
  if (layer.type === 'roads') {
    map.updateRenderInfo(layer.name, { renderInfo: { polylinesWidth: 18 } });
  }
}

map.updateColorMap("table_osm_roads", {
  colorMap: {
    domainSpec: { type: ColorMapDomainStrategy.MIN_MAX }
  }
});
map.updateThematic("table_osm_roads", {
  collection: enrichedRoads,
  property: "properties.compute.laneCountSafe"
});
map.updateRenderInfo("table_osm_roads", { isColorMap: true });
map.draw();
`;
const compactnessGrammar = `{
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
      outputColumnName: 'compactness',
      attributes: { area: 'shape_area', perim: 'shape_leng' },
      wgslFunction: 'return (4.0 * 3.14159265 * area) / (perim * perim);',
    },
  ],
  map: {
    layerRefs: [
      {
        dataRef: 'neighborhoods',
        getFnv: 'compute.compactness',
        colorMapInterpolator: 'interpolateViridis',
        legend: true,
      },
    ],
  },
}`

const compactnessPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")

compactness = ak.Compute.gpgpu(
    source=neighborhoods,
    variable_mapping={"area": "shape_area", "perim": "shape_leng"},
    wgsl_body="return (4.0 * 3.14159265 * area) / (perim * perim);",
    result_field="compactness",
)

spec = ak.Spec(
    data=[neighborhoods],
    transforms=[compactness],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods).encode(
                    color=ak.field("compute.compactness", ak.Scale(scheme="viridis"))
                )
            ]
        )
    ],
)
spec.widget()
`
</script>

# Property computation

`gpgpuPipeline()` runs a WGSL function over every feature in a GeoJSON `FeatureCollection` and writes the result into `feature.properties.compute`.

This is the part of `autk-compute` to use when you want to derive new metrics directly from existing feature attributes, such as compactness, weighted scores, normalized values, or custom indicators.

## Minimal example

```ts
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';

const compute = new AutkComputeEngine();
const result = await compute.gpgpuPipeline({
  collection: myFeatureCollection,
  variableMapping: {
    area: 'properties.area',
    floors: 'properties.floors',
  },
  resultField: 'volume',
  wgslBody: 'return area * floors;',
});
```

The returned collection is a copy of the input collection with computed values added under `properties.compute.volume`.

## Neighborhood compactness

This example computes a compactness-like score from neighborhood area and perimeter, then sends the result directly to the map as thematic data.

<ClientOnly>
  <CodePlayground :code="compactnessCode" :grammar-spec="compactnessGrammar" :python-code="compactnessPython" out="dom" :auto-run="false" />
</ClientOnly>

## Variable mapping

`variableMapping` connects WGSL variable names to feature-property paths.

```ts
variableMapping: {
  x: 'properties.longitude',
  y: 'properties.latitude',
  pop: 'properties.population',
}
```

If the path does not start with `properties.`, `geometry.`, or `id`, `autk-compute` treats it as a feature property path automatically. So `'shape_area'` and `'properties.shape_area'` are both valid.

All mapped scalar values are passed to WGSL as `f32`.

## Result fields

For a single output value, use `resultField`:

```ts
resultField: 'score',
wgslBody: 'return x * 0.25 + y * 0.75;'
```

That value will be written to:

```ts
feature.properties.compute.score
```

For multiple output values, use `outputColumns` instead:

```ts
const result = await compute.gpgpuPipeline({
  collection,
  variableMapping: { x: 'x', y: 'y' },
  outputColumns: ['sum', 'product'],
  wgslBody: `
    var result: array<f32, 2>;
    result[0] = x + y;
    result[1] = x * y;
    return result;
  `,
});
```

## Geometry

A feature's geometry can be bound as a typed, topology-aware input. Use the value `'geometry'` and read it through node and point accessors in WGSL:

```ts
variableMapping: { road: 'geometry', height: 'properties.height' },
wgslBody: `
  for (var n = road.index; n < road.next; n++) {
    let line = road_node(n);
    if (line.kind != 3u) { continue; } // LineString
    for (var i = line.pointStart; i + 1u < line.pointEnd; i++) {
      let a = road_points[i].xy;
      let b = road_points[i + 1u].xy;
      // Use a and b, two consecutive points of the same LineString.
    }
  }
  return height;
`,
```

Autark infers the binding for every GeoJSON geometry type, so do not add the geometry name to `attributeArrays` or `attributeMatrices`. Each node is one component of the geometry: `line.kind` distinguishes it (for example `3u` for `LineString`), and `pointStart`/`pointEnd` delimit its slice of `road_points`. Shared endpoints between separate parts are not reported as an edge, which is what you want for a shadow or length analysis that must not invent a connection.

:::warning Migrating from 4.x
Replace a `geometry.coordinates` mapping with `'geometry'`, and remove its array or matrix configuration. The old matrix binding is rejected instead of silently producing zeros. A mapping to `'properties.geometry'` still reads a property, not the feature geometry.
:::

## Arrays, matrices, and uniforms

Array lengths must be nonnegative integers. Matrix columns and fixed row counts must be positive integers; `rows: 'auto'` supports empty matrices and reports zero rows, with padded GPU storage. Invalid dimensions reject the computation, and GPU failures propagate to the caller after partial allocations are cleaned up.

The pipeline also supports richer inputs when a single scalar per feature is not enough.

| Input | Purpose |
|---|---|
| `attributeArrays` | Fixed-length per-feature arrays |
| `attributeMatrices` | Per-feature matrices |
| `uniforms` | Global scalar constants |
| `uniformArrays` | Global constant arrays |
| `uniformMatrices` | Global read-only storage matrices |

`uniformArrays` and `uniformMatrices` are read-only global storage arrays and matrices, not mutable function-local copies. Access arrays as `name[index]` with `name_length`; access a row-major matrix as `name[row * name_cols + col]` with `name_rows` and `name_cols`. Each global array or matrix consumes a storage binding, so a dispatch that exceeds the device binding limit rejects before GPU resources are created. GPU validation, memory, and internal errors now reject `gpgpuPipeline()` with the GPU error message instead of silently returning zeroed output.

### Arrays

```ts
variableMapping: {
  score: 'score',
  weights: 'weights',
},
attributeArrays: {
  weights: 5,
},
wgslBody: `
  var total = 0.0;
  for (var i = 0u; i < weights_length; i++) {
    total += weights[i];
  }
  return score * total;
`,
```

### Matrices

```ts
variableMapping: {
  mat: 'transform_matrix',
},
attributeMatrices: {
  mat: { rows: 'auto', cols: 3 },
},
wgslBody: `
  var trace = 0.0;
  for (var i = 0u; i < mat_rows; i++) {
    trace += mat[i * mat_cols + i];
  }
  return trace;
`,
```

### Uniforms

```ts
uniforms: { multiplier: 2.5 },
uniformArrays: { coeffs: [0.3, 0.5, 0.2] },
wgslBody: 'return (x * coeffs[0] + y * coeffs[1]) * multiplier;',
```

## OSM road example

This example follows the same pattern as the gallery OSM compute example. It loads roads, fixes missing or invalid lane counts, and colors the network by the computed value.

<ClientOnly>
  <CodePlayground :code="roadsCode" out="dom" :auto-run="true" />
</ClientOnly>

## Notes

- The input collection is not mutated; a new collection is returned.
- The same mapped path can resolve dotted join keys such as `sjoin.avg.lst.band_1`, as well as `properties.sjoin.avg['lst.band_1']`.
- A GPU validation, memory, or internal error rejects the pipeline with the GPU's own message instead of returning zeroed output.
- Missing numeric values fall back to `0` in the pipeline.
- GPU dispatch overhead can outweigh the gains for very small datasets.
- `AutkComputeEngine` is the main public API. `ComputeGpgpu` is the lower-level class used internally and in some gallery examples.

:::tip WGSL return types
Return a single `f32` when using `resultField`, or return `array<f32, N>` when using `outputColumns`.
:::
