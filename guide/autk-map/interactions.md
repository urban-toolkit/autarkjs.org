---
package: autk-map
title: Interactions
---

<script setup>
const pickingCode = `
import { AutkMap, MapEvent } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const neighborhoods = await fetch("/data/mnt_neighs_proj.geojson")
  .then((res) => res.json());

map.loadCollection("neighborhoods", {
  collection: neighborhoods,
  type: "polygons"
});

map.updateRenderInfo("neighborhoods", { isClick: true });

map.events.on(MapEvent.CLICK, ({ selection, layerId }) => {
  console.log({ layerId, selection });
});

map.draw();
`;

const pickingGrammar = `{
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
      { dataRef: 'neighborhoods', isPick: true },
    ],
  },
}`

const hoverCode = `
import { AutkMap, MapEvent } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas, { showUi: false });
await map.init();

const neighborhoods = await fetch("/data/mnt_neighs_proj.geojson")
  .then((res) => res.json());

map.loadCollection("neighborhoods", { collection: neighborhoods });
map.updateRenderInfo("neighborhoods", { isHover: true, isClick: true });

map.events.on(MapEvent.HOVER, ({ selection, layerId, source }) => {
  if (source === "pointer") console.log("hover", layerId, selection);
});

map.events.on(MapEvent.CLICK, ({ selection }) => {
  console.log("click selection", selection);
});

// A tooltip provider receives the hovered component id.
map.setTooltip("neighborhoods", (id) => "Feature " + id);
map.draw();
`;

const highlightCode = `
import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const collection = await fetch("/data/mnt_neighs_proj.geojson")
  .then((res) => res.json());

map.loadCollection("neighborhoods", { collection });
map.updateRenderInfo("neighborhoods", { isClick: true });
map.setSkipped("neighborhoods", [5, 8, 13, 18, 20, 25]);
map.setSelection("neighborhoods", [10, 12, 15]);
map.draw();
`;

const highlightGrammar = `{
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
        isPick: true,
        skippedComps: [5, 8, 13, 18, 20, 25],
        pickedComps: [10, 12, 15],
      },
    ],
  },
}`

const visibilityCode = `
import { AutkMap } from "@urban-toolkit/autk-map";

const map = new AutkMap(canvas);
await map.init();

const [neighborhoods, points] = await Promise.all([
  fetch("/data/mnt_neighs_proj.geojson").then((res) => res.json()),
  fetch("/data/mnt_noise_proj.geojson").then((res) => res.json())
]);

map.loadCollection("neighborhoods", { collection: neighborhoods, type: "polygons" });
map.loadCollection("points", { collection: points, type: "points" });
map.updateRenderInfo("points", { renderInfo: { pointSize: 120 }, isSkip: true });
map.draw();
`;

const visibilityGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_noise_proj.geojson',
      outputTableName: 'points',
      coordinateFormat: 'EPSG:3395',
    },
  ],
  map: {
    layerRefs: [
      { dataRef: 'neighborhoods' },
      { dataRef: 'points', pointSize: 120, isSkip: true },
    ],
  },
}`

const visibilityPython = `import pyautark as ak

neighborhoods = ak.GeoJSON("neighborhoods", url="/data/mnt_neighs.geojson", coordinate_format="EPSG:4326")
points = ak.GeoJSON("points", url="/data/mnt_noise_proj.geojson", coordinate_format="EPSG:3395")

spec = ak.Spec(
    data=[neighborhoods, points],
    views=[
        ak.Map(
            layers=[
                ak.Layer(neighborhoods),
                ak.Layer(points, visible=False).style(size=120),
            ]
        )
    ],
)
spec.widget()
`

const cameraCode = `
import { AutkDb } from '@urban-toolkit/autk-db';
import { AutkMap } from '@urban-toolkit/autk-map';

const db = new AutkDb();
await db.init();
await db.loadOsm({
  pbfFileUrl: '/data/lower_mnt.osm.pbf',
  queryArea: { geocodeArea: 'New York', areas: ['Financial District'] },
  autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
});

const map = new AutkMap(canvas);
await map.init();
for (const { name, type } of db.getLayersMetadata()) {
  map.loadCollection(name, { collection: await db.getLayer(name), type });
}

const center = map.camera.getLookAt();
const distance = 10000 / Math.pow(2, 14 - 10); // zoom 14
const pitch = (50 * Math.PI) / 180;
const bearing = (30 * Math.PI) / 180;
const h = distance * Math.sin(pitch);
map.camera.resetCamera(
  [0, 0, 1],
  center,
  [center[0] - h * Math.sin(bearing), center[1] - h * Math.cos(bearing), center[2] + distance * Math.cos(pitch)],
);
map.camera.update();
map.draw();
`

const cameraGrammar = `{
  data: [
    {
      type: 'osm',
      pbfFileUrl: '/data/lower_mnt.osm.pbf',
      outputTableName: 'osm',
      queryArea: { geocodeArea: 'New York', areas: ['Financial District'] },
      autoLoadLayers: { layers: ['surface', 'roads', 'buildings'] },
    },
  ],
  map: {
    camera: { pitch: 50, bearing: 30, zoom: 14 },
    layerRefs: [
      { dataRef: 'osm_surface' },
      { dataRef: 'osm_roads' },
      { dataRef: 'osm_buildings' },
    ],
  },
}`

const cameraPython = `import pyautark as ak

osm = ak.OSM("osm", pbf_file_url="/data/lower_mnt.osm.pbf", area="New York", areas=["Financial District"], layers=["surface", "roads", "buildings"])

spec = ak.Spec(
    data=[osm],
    views=[
        ak.Map(
            camera=ak.Camera(zoom=14, pitch=50, bearing=30),
            layers=[ak.Layer("osm_surface"), ak.Layer("osm_roads"), ak.Layer("osm_buildings")],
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
  width: 22%;
  white-space: nowrap;
}
</style>

<div class="package-page">

# Interactions

Autark separates transient pointer feedback from persistent selection state. Clicking selects features, hovering previews them, and both can target different layers without overwriting each other. Programmatic selection and skipping reuse the same component IDs, so linked charts, filters, or external state can drive the map directly.

## Click

Double-clicking selects components on a clickable layer.

<ClientOnly>
  <CodePlayground :code="pickingCode" :grammar-spec="pickingGrammar" out="both" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Enable clicking with `isClick: true` and subscribe to `MapEvent.CLICK`. `map.activeClickLayer` reports the active clickable layer; enabling a second layer moves clicking there, and `isClick: false` clears its selection.

| Field | Description |
|---|---|
| `layerId` | Layer that produced the event. Layers without `isClick: true` never emit. |
| `selection` | Selected component IDs in that layer; an empty array means the user clicked outside any feature. |

</ApiOnly>

<ApiOnly mode="grammar">

Set `isPick: true` on a `map.layerRefs` entry to allow interactive double-click selection. Link selections to plots via `links` or inspect them from JavaScript.

</ApiOnly>

<ApiOnly mode="python">

In Jupyter notebooks, `spec.widget()` exposes reactive traits for inspecting and driving map interactions directly from Python.

```python
w = spec.widget()
w.observe(lambda change: print("Picked:", change["new"]), names=["picked"])
w.hidden = {"neighborhoods": [0, 3]}
w.feature_tooltip = {"neighborhoods": ["ntaname", "shape_area"]}
```

</ApiOnly>

## Hover and tooltips

Hover highlights one feature temporarily without overwriting the click selection, and optional tooltips appear while that layer is hovered.

<ClientOnly>
  <CodePlayground :code="hoverCode" out="both" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Enable hover with `isHover: true` and listen to `MapEvent.HOVER`, which emits `{ layerId, selection, source }` (`source` is `'pointer'` for pointer movement and `'api'` for `setHover()`). Attach tooltips with `map.setTooltip(layerId, (id) => string)` and remove them with `setTooltip(layerId, null)`. Customize selection and hover colors with `map.style.setHighlightColor()` and `map.style.setHoverColor()`.

</ApiOnly>

<ApiOnly :mode="['grammar', 'python']">

:::info Hover and tooltip support
Custom hover listeners and tooltip callbacks (`isHover`, `setTooltip`) are currently available in `autark` and will be exposed in `autk-grammar` and `pyautark` in a future release.
:::

</ApiOnly>

## Selection and skip

Programmatic selection emphasizes specific components while keeping them visible, and skipping hides individual components so they cannot be clicked or hovered. Both use the same zero-based component IDs as the loaded collection.

<ClientOnly>
  <CodePlayground :code="highlightCode" :grammar-spec="highlightGrammar" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

- `map.setSelection(id, ids)` replaces highlighted components (`[]` clears).
- `map.setSkipped(id, ids)` hides the given component IDs (`[]` shows all again).
- `map.setHover(id, ids)` highlights components as hovered and emits `MapEvent.HOVER` with `source: 'api'`.

</ApiOnly>

<ApiOnly mode="grammar">

Pass initial component indices directly on a `map.layerRefs` entry via `pickedComps` and `skippedComps`.

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `ak.Layer(source, pick=True, picked=[0, 3], skipped=[5])` to start with two highlighted features and one hidden feature. These are zero-based indices into the loaded collection.
:::

</ApiOnly>

## Layer visibility

Layers can be hidden without removing them from the map so they can be toggled back on immediately from code or the layer menu. The example below loads `points` hidden initially; open the map's layer menu to toggle it on.

<ClientOnly>
  <CodePlayground :code="visibilityCode" :grammar-spec="visibilityGrammar" :python-code="visibilityPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Toggle layer visibility with `map.updateRenderInfo(id, { isSkip: true | false })`, or detach a layer and free its GPU resources with `map.removeLayer(id)`. Restack visible 2D layers bottom-first with `map.setLayerOrder(ids)` and read the current order with `map.getLayerOrder()`.

</ApiOnly>

<ApiOnly mode="grammar">

Set `isSkip: true` on a `map.layerRefs` entry to load the layer hidden (still toggleable from the layer menu).

</ApiOnly>

<ApiOnly mode="python">

Set `visible=False` on `ak.Layer(...)` to load the layer hidden (still toggleable from the layer menu).

</ApiOnly>

## Camera controls

Camera controls position the viewpoint, tilt and rotate around the scene, and frame loaded layers.

<ClientOnly>
  <CodePlayground :code="cameraCode" :grammar-spec="cameraGrammar" :python-code="cameraPython" out="dom" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

Use `map.setView({ center, zoom, projection })` (WGS84 `{ latitude, longitude }` center, 256 px Web Mercator zoom, `'perspective' | 'orthographic'`) to position the camera independently of loading data, or `map.fitBounds(bounds?)` to frame a workspace-CRS rectangle (defaulting to the first loaded collection).

[`map.camera`](/api/autk-core/classes/Camera) exposes `yaw()`, `pitch()`, `zoom()`, `setProjection()`, `saveState()`, and `restoreState()`, while `map.resetCamera()` restores the default view. Navigation methods request frames automatically in on-demand rendering mode.

</ApiOnly>

<ApiOnly mode="grammar">

Configure the initial camera on a `map` entry using `camera`.

| Option | Type | Description |
|---|---|---|
| `center` | `[lon, lat]` | WGS84 point the camera looks at. |
| `zoom` | `number` | Zoom level (each step doubles the scale). |
| `pitch` | `number` | Tilt from straight down in degrees (`0` to `< 90`). |
| `bearing` | `number` | Compass heading in degrees clockwise from north (`0`–`360`). |
| `motion` | `CameraMotionStep[]` | Optional sequential camera tour played after drawing. |

Pass `motion` to animate the camera through a sequence of viewpoints after the map draws, and inspect or cancel active playback via `grammar.tours`.

```js
camera: {
  pitch: 45,
  zoom: 14,
  motion: [
    { bearing: 90, pitch: 55, seconds: 4 },
    { center: [-74.011, 40.708], zoom: 15, bearing: 180, seconds: 5 },
  ],
}
```

</ApiOnly>

<ApiOnly mode="python">

Pass `camera=ak.Camera(...)` to `ak.Map(...)`.

| Parameter | Type | Description |
|---|---|---|
| `zoom` | `float` | Zoom level. |
| `pitch` | `float` | Tilt from straight down in degrees (`0` to `< 90`). |
| `bearing` | `float` | Compass heading in degrees clockwise from north (`0`–`360`). |

</ApiOnly>

See [UI options and lifecycle](./#ui-options-and-lifecycle) for hiding the floating map interface and cleaning up a map when its component is removed.

</div>
