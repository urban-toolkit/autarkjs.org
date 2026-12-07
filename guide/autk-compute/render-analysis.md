---
package: autk-compute
title: Render analysis
---

<script setup>
const skyExposureCode = `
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
    layers: ["surface", "parks", "water", "roads", "buildings"]
  }
});

const compute = new AutkComputeEngine();
const roads = await db.getLayer("table_osm_roads");
const buildings = await db.getLayer("table_osm_buildings");
const roadsWithSky = await compute.renderPipeline({
  layers: [{
    id: "table_osm_buildings",
    collection: buildings,
    type: "buildings"
  }],
  viewpoints: {
    collection: roads,
    sampling: { directions: 1 }
  },
  aggregation: {
    type: "classes",
    includeBackground: true,
    backgroundLayerType: "sky"
  },
  tileSize: 64
});

const enrichedRoads = {
  ...roadsWithSky,
  features: roadsWithSky.features.map((feature) => ({
    ...feature,
    properties: {
      ...feature.properties,
      compute: {
        ...(feature.properties?.compute ?? {}),
        skyViewFactor: Number(feature.properties?.compute?.render?.classes?.sky ?? 0)
      }
    }
  }))
};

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
    domainSpec: { type: ColorMapDomainStrategy.PERCENTILE, params: [5, 95] }
  }
});
map.updateThematic("table_osm_roads", {
  collection: enrichedRoads,
  property: "properties.compute.skyViewFactor"
});
map.updateRenderInfo("table_osm_roads", { isColorMap: true });
map.updateRenderInfo("table_osm_buildings", { opacity: 0.85 });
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
      viewpoints: { dataRef: 'mnt_roads', sampling: { directions: 8 } },
      aggregation: { type: 'classes', includeBackground: true },
      tileSize: 64,
    },
  ],
  map: {
    camera: { zoom: 14, pitch: 45 },
    layerRefs: [
      { dataRef: 'mnt_buildings', color: '#bbbbbb', opacity: 0.35 },
      { dataRef: 'sky', getFnv: 'compute.render.classes.background', colorMapInterpolator: 'interpolateBlues', width: 14, legend: true },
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
    viewpoints={"source": "mnt_roads", "sampling": {"directions": 8}},
    aggregation={"type": "classes", "includeBackground": True},
    tile_size=64,
)

spec = ak.Spec(
    data=[osm],
    transforms=[sky],
    views=[
        ak.Map(
            camera=ak.Camera(zoom=14, pitch=45),
            layers=[
                ak.Layer("mnt_buildings", id="buildings").style(color="#bbbbbb", opacity=0.35),
                ak.Layer("sky", id="sky exposure")
                .encode(color=ak.field("compute.render.classes.background", ak.Scale(scheme="blues")))
                .style(width=14),
            ],
        )
    ],
)
spec.widget()
`
</script>

# Render analysis

`renderPipeline()` computes visibility-style metrics by rendering one or more geometry layers from sampled viewpoints and aggregating what each viewpoint can see.

This is the part of `autk-compute` to use for metrics such as:

- sky exposure
- park and water visibility
- object-to-object visibility
- facade or window view quality
- semantic scene composition from many viewpoints

## Minimal example

```ts
import { AutkComputeEngine } from '@urban-toolkit/autk-compute';

const compute = new AutkComputeEngine();
const result = await compute.renderPipeline({
  layers: [{ id: 'buildings', collection: buildings, type: 'buildings' }],
  viewpoints: { collection: roads, sampling: { directions: 1 } },
  aggregation: { type: 'classes', includeBackground: true, backgroundLayerType: 'sky' },
});
```

For the centroid strategy used here, the returned collection is a copy of the viewpoints collection enriched with values under `properties.compute.render`. The `building-windows` strategy returns a derived window-point collection instead.

## Sky exposure on roads

This example follows the existing gallery pattern. Roads act as viewpoints, buildings act as occluders, and the transparent background is counted as `sky`.

<ClientOnly>
  <CodePlayground :code="skyExposureCode" :grammar-spec="skyExposureGrammar" :python-code="skyExposurePython" out="dom" :auto-run="false" />
</ClientOnly>

## Core inputs

| Input | Description |
|---|---|
| `layers` | The scene layers to render from each sampled viewpoint |
| `viewpoints` | The collection used to derive camera origins and receive results |
| `aggregation` | How rendered pixels are reduced back onto each viewpoint |
| `camera` | Optional field of view and clipping settings |
| `coordinateOrigin` | Shared `[x, y]` precision origin for scene and camera coordinates; defaults to the viewpoints' origin |
| `tileSize` | Render resolution per sample; must be a positive integer multiple of 8 |

## Comparing scenes or subsets

When comparing baseline/proposal scenes or different subsets of viewpoints, reuse one `coordinateOrigin` from the unchanged reference geometry:

```ts
import { computeOrigin } from '@urban-toolkit/autk-core'
const coordinateOrigin = computeOrigin(baselineBuildings)
const baseline = await compute.renderPipeline({ ...baselineParams, coordinateOrigin })
const proposal = await compute.renderPipeline({ ...proposalParams, coordinateOrigin })
```

Both parameter objects should also share camera and sampling settings. Independently choosing an origin for each subset can change floating-point rounding and create false small differences, even in an unchanged scene. Urbane's road-impact analysis uses this fixed-origin contract.

GPU allocation or execution failures reject the promise and release partial allocations; report the failure instead of interpreting a missing result as zero exposure.

## Aggregation modes

### Class aggregation

Use class aggregation when you want to know **how much of each semantic layer type** is visible from a viewpoint.

```ts
aggregation: {
  type: 'classes',
  includeBackground: true,
  backgroundLayerType: 'sky',
}
```

Typical outputs include:

- sky view factor
- visible share of parks
- visible share of water
- visible share of buildings or roads

The values are written under:

```ts
feature.properties.compute.render.classes
```

### Object aggregation

Use object aggregation when you need **which individual objects** are visible, not just which class they belong to.

```ts
aggregation: { type: 'objects' }
```

For this mode, it is usually helpful to define `objectIdProperty` on each render layer so visibility can be mapped back to stable feature identifiers.

The values are written under:

```ts
feature.properties.compute.render.objects
```

This is the right mode for building-to-building visibility or selected-object analysis. Object values are fractions of samples in which an object is observed, **not pixel-coverage fractions**; a visible sliver and a large visible surface can both count as observed in a sample. Road sky exposure from a single upward view is an approximation, not a validated hemispherical sky-view factor.

## Viewpoints and sampling

`viewpoints` defines both the source features and the strategy used to generate camera samples.

### Centroid strategy

The default strategy uses the feature centroid as the view origin.

```ts
viewpoints: {
  collection: roads,
  strategy: { type: 'centroid' },
  sampling: { directions: 8 },
}
```

### Building-windows strategy

For facade- or apartment-style analysis, the pipeline can derive window viewpoints from building geometry.

```ts
viewpoints: {
  collection: buildings,
  strategy: { type: 'building-windows', floors: 10 },
}
```

This strategy is used by the gallery view-score example to evaluate visibility from many windows on a selected building. It returns one derived point feature per window, **not** one result feature per original building. Each point has a `windowId` and metadata such as `sourceFeatureIndex`, `geometryIndex`, and `floorIndex` in its properties.

Use `sourceFeatureIndex` to associate a window with `buildings.features[sourceFeatureIndex]`, and `geometryIndex` to identify its original building component. Aggregate the window metrics yourself if you need a single score per building. Do not pass window feature indices directly as building selection indices; `windowId` is the key to join results back to their windows.

Window cameras are oriented from the facade layout; the centroid strategy's `sampling` controls are not applied to `building-windows`.

### Sampling controls

| Option | Meaning |
|---|---|
| `directions` | Number of horizontal directions sampled per viewpoint |
| `azimuthOffsetDeg` | Starting azimuth for the first direction |
| `pitchDeg` | Shared vertical pitch applied to all directions |

## Camera controls

The render pipeline also supports optional camera controls:

```ts
camera: {
  fov: 90,
  clip: { near: 1, far: 5000 },
}
```

These settings are useful when tuning visibility scale, occlusion depth, or analysis resolution.

## Output shape

With `centroid`, the render pipeline returns a copy of the source viewpoints collection. With `building-windows`, it returns the derived window-point collection. In both cases, computed metrics live inside `properties.compute.render`; the input collection is not mutated.

```ts
feature.properties.compute.render
```

Depending on the aggregation mode, you will typically read either:

```ts
feature.properties.compute.render.classes
```

or:

```ts
feature.properties.compute.render.objects
```

## Typical workflows

- roads → sample visible sky or buildings
- points → sample visible class composition around sensors
- buildings → sample visibility from centroids
- buildings with `building-windows` → evaluate facade or apartment views

For end-to-end examples that combine compute, database updates, and map rendering, continue to [Patterns](./patterns).
