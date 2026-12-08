---
package: autk-compute
title: Render analysis
---

<script setup>
const skyExposureCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { AutkDb } from "@urban-toolkit/autk-db";
import { ColorMapInterpolator } from "@urban-toolkit/autk-core";
import { AutkMap } from "@urban-toolkit/autk-map";

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  outputTableName: "mnt",
  queryArea: { bbox: [-74.015, 40.703, -74.003, 40.713] },
  autoLoadLayers: { layers: ["roads", "buildings"] },
});

const compute = new AutkComputeEngine();
const roads = await db.getLayer("mnt_roads");
const buildings = await db.getLayer("mnt_buildings");

const sky = await compute.renderPipeline({
  layers: [{ id: "buildings", collection: buildings, type: "buildings" }],
  viewpoints: { collection: roads, sampling: { directions: 4 } },
  aggregation: { type: "classes", includeBackground: true, backgroundLayerType: "sky" },
  tileSize: 64,
});

const map = new AutkMap(canvas);
await map.init();
map.loadCollection("buildings", { collection: buildings, type: "buildings" });
map.updateRenderInfo("buildings", { opacity: 0.35 });
map.loadCollection("sky", { collection: sky, type: "roads" });
map.updateRenderInfo("sky", { renderInfo: { polylinesWidth: 14 } });
map.updateColorMap("sky", {
  colorMap: { interpolator: ColorMapInterpolator.SEQ_BLUES },
});
map.updateThematic("sky", {
  collection: sky,
  property: "properties.compute.render.classes.sky",
});
map.updateRenderInfo("sky", { isColorMap: true });
map.draw();
`;

const skyExposureGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.015, 40.703, -74.003, 40.713] },
      autoLoadLayers: { layers: ['roads', 'buildings'] },
    },
  ],
  compute: [
    {
      type: 'render',
      outputTableName: 'sky',
      layers: [{ id: 'buildings', dataRef: 'mnt_buildings', type: 'buildings' }],
      viewpoints: { dataRef: 'mnt_roads', sampling: { directions: 4 } },
      aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
      tileSize: 64,
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'mnt_buildings', opacity: 0.35 },
      { dataRef: 'sky', getFnv: 'compute.render.classes.sky', colorMapInterpolator: 'interpolateBlues', width: 14, legend: true },
    ],
  },
}`

const skyExposurePython = `import pyautark as ak

osm = ak.OSM(
    "mnt",
    bbox=(-74.015, 40.703, -74.003, 40.713),
    layers=["roads", "buildings"],
    source="pbf",
    pbf_file_url="/data/lower_mnt.osm.pbf",
)

sky = ak.Compute.render(
    output="sky",
    layers=[{"id": "buildings", "source": "mnt_buildings", "type": "buildings"}],
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 4}},
    aggregation={"type": "classes", "includeBackground": True, "backgroundLayerType": "sky"},
    tile_size=64,
)

spec = ak.Spec(
    data=[osm],
    transforms=[sky],
    views=[
        ak.Map(
            layers=[
                ak.Layer("mnt_buildings", id="buildings").style(opacity=0.35),
                ak.Layer("sky", id="sky exposure")
                .encode(color=ak.field("compute.render.classes.sky", ak.Scale(scheme="blues")))
                .style(width=14),
            ],
        )
    ],
)
spec.widget()
`

const windowViewsCode = `
import { AutkComputeEngine } from "@urban-toolkit/autk-compute";
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: "/data/lower_mnt.osm.pbf",
  outputTableName: "mnt",
  queryArea: { bbox: [-74.013, 40.705, -74.009, 40.708] },
  autoLoadLayers: { layers: ["surface", "parks", "buildings"] },
});

const compute = new AutkComputeEngine();
const parks = await db.getLayer("mnt_parks");
const buildings = await db.getLayer("mnt_buildings");

const windows = await compute.renderPipeline({
  layers: [
    { id: "parks", collection: parks, type: "parks" },
    { id: "buildings", collection: buildings, type: "buildings" },
  ],
  viewpoints: {
    collection: buildings,
    strategy: { type: "building-windows", floors: 4 },
  },
  aggregation: { type: "classes", includeBackground: true, backgroundLayerType: "sky" },
  camera: { fov: 90, clip: { near: 1, far: 5000 } },
  tileSize: 64,
});

for (const { name } of db.getLayersMetadata()) {
  const fc = await db.getLayer(name);
  console.log(name + ": " + fc.features.length + " features");
  console.log(fc.features.slice(0, 3).map((f) => f.properties));
}
console.log("window_views: " + windows.features.length + " features");
console.log(windows.features.slice(0, 3).map((f) => f.properties));
`;

const windowViewsGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'mnt',
      queryArea: { bbox: [-74.013, 40.705, -74.009, 40.708] },
      autoLoadLayers: { layers: ['surface', 'parks', 'buildings'] },
    },
  ],
  compute: [
    {
      type: 'render',
      outputTableName: 'window_views',
      layers: [
        { id: 'parks', dataRef: 'mnt_parks', type: 'parks' },
        { id: 'buildings', dataRef: 'mnt_buildings', type: 'buildings' },
      ],
      viewpoints: {
        dataRef: 'mnt_buildings',
        strategy: { type: 'building-windows', floors: 4 },
      },
      aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
      camera: { fov: 90, clip: { near: 1, far: 5000 } },
      tileSize: 64,
    },
  ],
}`

const windowViewsPython = `import pyautark as ak

osm = ak.OSM(
    "mnt",
    bbox=(-74.013, 40.705, -74.009, 40.708),
    layers=["surface", "parks", "buildings"],
    source="pbf",
    pbf_file_url="/data/lower_mnt.osm.pbf",
)

window_views = ak.Compute.render(
    output="window_views",
    layers=[
        {"id": "parks", "source": "mnt_parks", "type": "parks"},
        {"id": "buildings", "source": "mnt_buildings", "type": "buildings"},
    ],
    viewpoints={
        "source": "mnt_buildings",
        "strategy": {"type": "building-windows", "floors": 4},
    },
    aggregation={"type": "classes", "includeBackground": True, "backgroundLayerType": "sky"},
    camera={"fov": 90, "clip": {"near": 1, "far": 5000}},
    tile_size=64,
)

spec = ak.Spec(
    data=[osm],
    transforms=[window_views],
    views=[ak.Map(layers=[ak.Layer("window_views")])],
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

# Render analysis

Render analysis computes visibility-style urban metrics by rendering 3D scene layers from sampled viewpoints on the GPU and aggregating what each viewpoint can see. Use it for sky exposure, park or water visibility, object-to-object visibility, and facade view quality.

## Inputs and parameters

Every render pass takes three core inputs: the **scene `layers`** to draw as occluders or targets, the **`viewpoints`** collection and sampling strategy that generate camera origins, and an **`aggregation`** rule reducing rendered pixels into `feature.properties.compute.render`. Optional `camera` settings (`{ fov, clip: { near, far } }`) and `tileSize` (a positive multiple of `8`) tune analysis resolution and range.

<ApiOnly mode="js">

Call `compute.renderPipeline()` with `layers` (`{ id, collection, type, objectIdProperty? }`), `viewpoints` (`{ collection, strategy?, sampling? }`), `aggregation` (`{ type: 'classes', includeBackground?, backgroundLayerType? }` or `{ type: 'objects' }`), and optional `camera`, `tileSize`, and `coordinateOrigin`.

</ApiOnly>

<ApiOnly mode="grammar">

Add a `{ type: 'render', outputTableName, layers, viewpoints, aggregation }` entry to `compute`, referencing loaded tables via `dataRef` on each scene layer and on `viewpoints`. Optionally set `camera`, `tileSize`, `layerType`, and `writeBack: true` to persist the output table into `autk-db` for later `after: 'compute'` steps.

</ApiOnly>

<ApiOnly mode="python">

Create a render pass with `ak.Compute.render(output=..., layers=[...], viewpoints={...}, aggregation={...})`, referencing tables via `"source"` in each layer dict and in `viewpoints`, with optional `camera`, `tile_size`, and `layer_type`.

</ApiOnly>

## Class aggregation

Class aggregation (`type: 'classes'`) writes pixel-coverage shares per semantic layer type under `properties.compute.render.classes` (such as `sky`, `parks`, `water`, or `buildings`). In this example, road centroids look out in four horizontal directions (`sampling: { directions: 4 }`), buildings act as occluders, and visible background pixels are counted as `sky`.

<ClientOnly>
  <CodePlayground :code="skyExposureCode" :grammar-spec="skyExposureGrammar" :python-code="skyExposurePython" out="dom" :auto-run="false" />
</ClientOnly>

## Viewpoint strategies and camera

With the default `centroid` strategy, camera origins sit at each feature centroid and can be tuned with `sampling: { directions, azimuthOffsetDeg, pitchDeg }`. With `strategy: { type: 'building-windows', floors }`, Autark generates one derived point feature per facade window (carrying `windowId`, `sourceFeatureIndex`, `geometryIndex`, and `floorIndex`) oriented automatically from each facade.

<ClientOnly>
  <CodePlayground :code="windowViewsCode" :grammar-spec="windowViewsGrammar" :python-code="windowViewsPython" out="console" :auto-run="false" />
</ClientOnly>

## Object aggregation and output shape {#output-shape}

Use object aggregation (`{ type: 'objects' }`) when you need to know **which individual objects** are visible rather than class shares. Define `objectIdProperty` on scene layers so results map to stable feature IDs under `properties.compute.render.objects`. Object scores report the fraction of camera samples in which an object was observed, not pixel-coverage fractions.

Computed metrics never mutate the input collection. With `centroid`, the result mirrors the source viewpoints collection; with `building-windows`, it returns the derived window-point collection.

<ApiOnly mode="js">

When comparing baseline and proposal scenes or different viewpoint subsets, compute one shared `coordinateOrigin` from the unchanged reference geometry (`computeOrigin(baselineBuildings)` from `@urban-toolkit/autk-core`) and pass it to both `renderPipeline()` calls alongside identical camera and sampling settings so floating-point rounding stays consistent.

</ApiOnly>

Continue to [Patterns](./patterns) for end-to-end workflows combining GPU compute with DuckDB queries, maps, and linked plots.

</div>
