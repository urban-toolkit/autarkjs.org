# Class: AutkMap

Defined in: [autk-map/src/map.ts:142](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L142)

Main map controller for rendering, interaction, and layer lifecycle.

`AutkMap` initializes the renderer, camera, layer manager, and interaction
controllers, and exposes high-level APIs for loading and updating layers.

## Example

```ts
const canvas = document.getElementById('map-canvas') as HTMLCanvasElement;

const map = new AutkMap(canvas);
await map.init();

const geojsonData = { /* GeoJSON data */ };
map.loadCollection('my_data', { collection: geojsonData });
```

## Constructors

### Constructor

> **new AutkMap**(`canvas`, `options?`): `AutkMap`

Defined in: [autk-map/src/map.ts:221](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L221)

Creates an AutkMap instance bound to a canvas element.

#### Parameters

##### canvas

`HTMLCanvasElement`

Canvas element used as the WebGPU drawing surface.

##### options?

[`MapOptions`](../interfaces/MapOptions.md) = `{}`

Workspace CRS and whether floating UI elements are shown.

#### Returns

`AutkMap`

#### Throws

If the workspace CRS is unsupported.

#### Example

```ts
new AutkMap(canvas, { crs: 'EPSG:3857', showUi: false });
```

## Accessors

### activeClickLayer

#### Get Signature

> **get** **activeClickLayer**(): [`Layer`](Layer.md) \| `null`

Defined in: [autk-map/src/map.ts:753](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L753)

Currently active pick-enabled layer, if any.

##### Returns

[`Layer`](Layer.md) \| `null`

***

### activeHoverLayer

#### Get Signature

> **get** **activeHoverLayer**(): [`Layer`](Layer.md) \| `null`

Defined in: [autk-map/src/map.ts:1430](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1430)

The layer currently targeted for hover highlighting and events.

##### Returns

[`Layer`](Layer.md) \| `null`

***

### activeNamedSelection

#### Get Signature

> **get** **activeNamedSelection**(): `NamedSelection` \| `null`

Defined in: [autk-map/src/map.ts:446](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L446)

Active named selection edited by the native selection UI, or `null` when none is selected.

##### Returns

`NamedSelection` \| `null`

***

### camera

#### Get Signature

> **get** **camera**(): `Camera`

Defined in: [autk-map/src/map.ts:286](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L286)

View and projection camera.

##### Returns

`Camera`

***

### canvas

#### Get Signature

> **get** **canvas**(): `HTMLCanvasElement`

Defined in: [autk-map/src/map.ts:306](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L306)

Backing WebGPU canvas element.

##### Returns

`HTMLCanvasElement`

***

### events

#### Get Signature

> **get** **events**(): `EventEmitter`\<[`MapEventRecord`](../interfaces/MapEventRecord.md)\>

Defined in: [autk-map/src/map.ts:748](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L748)

Public typed map-event bus (e.g., picking).

##### Returns

`EventEmitter`\<[`MapEventRecord`](../interfaces/MapEventRecord.md)\>

***

### hasTerrain

#### Get Signature

> **get** **hasTerrain**(): `boolean`

Defined in: [autk-map/src/map.ts:391](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L391)

Whether 3D terrain mode is currently active on this map.

##### Returns

`boolean`

***

### hoverSampleInterval

#### Get Signature

> **get** **hoverSampleInterval**(): `number`

Defined in: [autk-map/src/map.ts:1448](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1448)

**`Internal`**

Terrain still prepares its visible scene before picks, so sample it less often.

##### Returns

`number`

***

### layerManager

#### Get Signature

> **get** **layerManager**(): [`LayerManager`](LayerManager.md)

Defined in: [autk-map/src/map.ts:301](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L301)

Ordered layer stack manager.

##### Returns

[`LayerManager`](LayerManager.md)

***

### namedSelections

#### Get Signature

> **get** **namedSelections**(): readonly `NamedSelection`[]

Defined in: [autk-map/src/map.ts:441](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L441)

All named selection groups currently managed by the map.

##### Returns

readonly `NamedSelection`[]

***

### renderer

#### Get Signature

> **get** **renderer**(): [`Renderer`](Renderer.md)

Defined in: [autk-map/src/map.ts:296](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L296)

WebGPU renderer.

##### Returns

[`Renderer`](Renderer.md)

***

### renderStats

#### Get Signature

> **get** **renderStats**(): [`FrameStatsSnapshot`](../interfaces/FrameStatsSnapshot.md)

Defined in: [autk-map/src/map.ts:1028](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1028)

CPU time and rate of the frames this map has rendered.

Time is measured on the CPU around preparing and submitting a frame, not
on the GPU, so it can look healthy while the GPU is the bottleneck. In
on-demand mode `framesPerSecond` is 0 while the map is idle, and
`frameCount` stops increasing. Reading it never triggers rendering.

##### Returns

[`FrameStatsSnapshot`](../interfaces/FrameStatsSnapshot.md)

A snapshot of the frame statistics.

***

### selectionTool

#### Get Signature

> **get** **selectionTool**(): [`SelectionTool`](../type-aliases/SelectionTool.md)

Defined in: [autk-map/src/map.ts:451](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L451)

Currently active tool of the native selection editor (`'none'` = normal map pan/zoom).

##### Returns

[`SelectionTool`](../type-aliases/SelectionTool.md)

***

### showUi

#### Get Signature

> **get** **showUi**(): `boolean`

Defined in: [autk-map/src/map.ts:401](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L401)

Whether any optional floating map control is enabled; the watermark remains visible.

##### Returns

`boolean`

***

### style

#### Get Signature

> **get** **style**(): [`MapStyle`](MapStyle.md)

Defined in: [autk-map/src/map.ts:291](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L291)

Instance-specific semantic map style.

##### Returns

[`MapStyle`](MapStyle.md)

***

### tracksHover

#### Get Signature

> **get** **tracksHover**(): `boolean`

Defined in: [autk-map/src/map.ts:1451](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1451)

**`Internal`**

Whether pointer motion is needed for hover.

##### Returns

`boolean`

***

### ui

#### Get Signature

> **get** **ui**(): [`AutkMapUi`](AutkMapUi.md)

Defined in: [autk-map/src/map.ts:396](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L396)

Map UI controller.

##### Returns

[`AutkMapUi`](AutkMapUi.md)

***

### uiConfig

#### Get Signature

> **get** **uiConfig**(): `Readonly`\<`Required`\<[`MapUiConfig`](../interfaces/MapUiConfig.md)\>\>

Defined in: [autk-map/src/map.ts:406](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L406)

Resolved per-element visibility of the map's optional floating UI controls.

##### Returns

`Readonly`\<`Required`\<[`MapUiConfig`](../interfaces/MapUiConfig.md)\>\>

***

### workspaceCrs

#### Get Signature

> **get** **workspaceCrs**(): `string`

Defined in: [autk-map/src/map.ts:260](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L260)

Coordinate system shared by normalized data, imagery, and terrain.

##### Returns

`string`

## Methods

### addNamedSelection()

> **addNamedSelection**(`selection`, `activate?`): `NamedSelection`

Defined in: [autk-map/src/map.ts:499](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L499)

Registers an existing `NamedSelection` on the map so its regions and flow arrows
render natively and stay synchronized with the selection editor UI.

#### Parameters

##### selection

`NamedSelection`

##### activate?

`boolean` = `true`

#### Returns

`NamedSelection`

***

### createNamedSelection()

> **createNamedSelection**(`name?`, `color?`): `NamedSelection`

Defined in: [autk-map/src/map.ts:490](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L490)

Creates a new named selection with an automatic label and configured or palette color,
registers it on the map, and makes it the active selection.

#### Parameters

##### name?

`string`

##### color?

`string`

#### Returns

`NamedSelection`

***

### destroy()

> **destroy**(): `void`

Defined in: [autk-map/src/map.ts:2075](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L2075)

Tears down map resources, event bindings, and GPU allocations.

#### Returns

`void`

Nothing. Repeated calls after destruction are ignored.

#### Throws

Never throws.

#### Example

```ts
map.destroy();
```

***

### draw()

> **draw**(`options?`): `void`

Defined in: [autk-map/src/map.ts:1977](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1977)

Starts rendering, either on every frame or only when the picture changes.

By default it draws once and then only when something changes.
A number, `{ fps }`, or `{ onDemand: false }` starts a continuous loop.
In on-demand mode:
camera navigation and resizing, layer loads, updates and removals, style
changes, picking and terrain changes each request a frame, and changes
made before the next frame are drawn once. Direct mutations are not
observed: mark CPU data or uniforms dirty when necessary, then call
[AutkMap.requestRender](#requestrender) to draw the updated resources.

Calling `draw` again replaces the current mode, so a map that is already
drawing continuously can be switched to on-demand rendering and back.

#### Parameters

##### options?

`number` \| [`MapDrawOptions`](../interfaces/MapDrawOptions.md) = `{}`

Target frames per second for the continuous loop (default `60`, `0` renders as fast as possible), or [MapDrawOptions](../interfaces/MapDrawOptions.md).

#### Returns

`void`

Nothing. Rendering is scheduled via `requestAnimationFrame`.

#### Throws

Never throws.

#### Example

```ts
map.draw();                    // draw only when something changes
map.draw(30);                  // redraw continuously at 30 fps
map.draw({ onDemand: false }); // redraw continuously at 60 fps
```

***

### fitBounds()

> **fitBounds**(`bounds?`, `options?`): `void`

Defined in: [autk-map/src/map.ts:1920](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1920)

Moves the camera, looking straight down, so a rectangle fits the viewport.

A flat map starts at the middle of its first layer from a fixed height, which can show nothing of a spread-out
collection. Call this after loading the layers to frame them: without an argument it frames the collection that
set the map origin (the first one loaded), otherwise the rectangle given, in workspace CRS coordinates. In
terrain mode, which frames its heightfield itself, or before any layer is loaded, it does nothing. Nothing
calls it for you, so existing maps keep their view.

#### Parameters

##### bounds?

[`MapBounds`](../type-aliases/MapBounds.md)

Optional rectangle `[minX, minY, maxX, maxY]` in the workspace CRS (not the `sourceCrs` of a
reprojected collection; convert longitude/latitude with `reprojectBounds()` from autk-core).

##### options?

[`FitBoundsOptions`](../interfaces/FitBoundsOptions.md) = `{}`

Optional framing options, such as `height` to fit the rectangle at roof elevation instead of ground level.

#### Returns

`void`

Nothing. The camera is moved and a frame is requested.

#### Throws

Never throws.

#### Example

```ts
await map.init();
map.loadCollection('parks', { collection });
map.fitBounds();
```

***

### getLayerOrder()

> **getLayerOrder**(): `string`[]

Defined in: [autk-map/src/map.ts:1685](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1685)

Returns the visible 2D layer IDs in draw order, bottom first.

#### Returns

`string`[]

***

### getTerrainTileStats()

> **getTerrainTileStats**(): [`TerrainTileStats`](../interfaces/TerrainTileStats.md) \| `null`

Defined in: [autk-map/src/map.ts:1840](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1840)

Statistics of the streamed terrain: the zoom of each window, how many
tiles are wanted and ready, samples still missing, and the request queue.
Read-only; it never triggers rendering, so it is safe to poll on a timer.

#### Returns

[`TerrainTileStats`](../interfaces/TerrainTileStats.md) \| `null`

The statistics, or `null` when terrain does not stream from tiles.

#### Throws

Never throws.

#### Example

```ts
const stats = map.getTerrainTileStats();
```

***

### getTerrainValidationStats()

> **getTerrainValidationStats**(): [`ElevationValidationStats`](../interfaces/ElevationValidationStats.md) \| `null`

Defined in: [autk-map/src/map.ts:1826](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1826)

Validation diagnostics shared by tile and normalized raster terrain. Null when disabled or absent.

#### Returns

[`ElevationValidationStats`](../interfaces/ElevationValidationStats.md) \| `null`

***

### getTileStats()

> **getTileStats**(`id`): [`TileLayerStats`](../interfaces/TileLayerStats.md) \| `null`

Defined in: [autk-map/src/map.ts:1013](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1013)

Statistics of a tile layer: what the last selection holds, how many
tiles are ready, drawn from an ancestor or missing, the request queue, the
texture cache and cumulative counters.

Reading it is cheap and never triggers rendering, so a page can poll it on
a timer without keeping the map busy.

#### Parameters

##### id

`string`

Tile layer identifier.

#### Returns

[`TileLayerStats`](../interfaces/TileLayerStats.md) \| `null`

The statistics, or `null` if there is no tile layer with that id.

#### Example

```ts
const stats = map.getTileStats('imagery');
if (stats?.idle) console.log('all tiles loaded');
```

***

### handleSelectionPointerCancel()

> **handleSelectionPointerCancel**(`event`): `boolean`

Defined in: [autk-map/src/map.ts:714](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L714)

**`Internal`**

Forwards document pointercancel from `MouseEvents` to the selection editor.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handleSelectionPointerDown()

> **handleSelectionPointerDown**(`event`): `boolean`

Defined in: [autk-map/src/map.ts:699](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L699)

**`Internal`**

Forwards canvas pointerdown from `MouseEvents` to the selection editor before camera pan.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handleSelectionPointerMove()

> **handleSelectionPointerMove**(`event`): `boolean`

Defined in: [autk-map/src/map.ts:704](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L704)

**`Internal`**

Forwards document pointermove from `MouseEvents` to the selection editor.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handleSelectionPointerUp()

> **handleSelectionPointerUp**(`event`): `boolean`

Defined in: [autk-map/src/map.ts:709](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L709)

**`Internal`**

Forwards document pointerup from `MouseEvents` to the selection editor.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### init()

> **init**(): `Promise`\<`void`\>

Defined in: [autk-map/src/map.ts:765](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L765)

Initializes renderer resources, event bindings, and UI.

#### Returns

`Promise`\<`void`\>

Promise that resolves when renderer initialization completes.

#### Throws

If WebGPU is not available or device acquisition fails.

#### Example

```ts
await map.init();
```

***

### loadCollection()

> **loadCollection**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:834](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L834)

Loads a GeoJSON feature collection as a map layer.

When `type` is omitted the layer type is inferred from all non-null
geometries in the collection. Implicit inference only works for
collections that resolve to a single geometry family
(Point → 'points', LineString → 'polylines', Polygon → 'polygons').
Mixed-geometry collections must pass an explicit `type`.

Supported layer types: 'surface', 'water', 'parks', 'roads', 'buildings',
'points', 'polylines', 'polygons', 'raster'.

#### Parameters

##### id

`string`

Unique layer identifier.

##### params

[`LoadCollectionParams`](../interfaces/LoadCollectionParams.md)

Load parameters.

#### Returns

`void`

#### Throws

If the layer type cannot be inferred or is invalid, the layer id already exists, reprojection or coordinates are invalid, geometry construction fails, or initial thematic/raster loading fails.

***

### loadMesh()

> **loadMesh**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:919](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L919)

Loads a prebuilt 3D triangle mesh directly into the map.

Mesh coordinates must already be expressed in the map's local coordinate
space, relative to the current shared origin.

#### Parameters

##### id

`string`

Layer identifier.

##### params

[`LoadMeshParams`](../interfaces/LoadMeshParams.md)

Mesh loading parameters.

#### Returns

`void`

Nothing. The mesh layer is created and registered with the map.

#### Throws

If the map origin has not been initialized.

***

### loadTerrain()

> **loadTerrain**(`params`): `void`

Defined in: [autk-map/src/map.ts:1750](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1750)

Loads elevation tiles or a normalized raster into the shared terrain renderer.
Imagery is optional and is loaded independently with loadTiles(). An existing
workspace origin and camera are reused. On an empty map, set the view before loading elevation tiles;
a raster can initialize its own origin and view from its bounds.
Without visible imagery, loaded surface layers supply the terrain geometry,
preserving their boundaries and holes. Visible tiles or RGB rasters retain
the larger elevation mesh. Maps without surface layers also retain that mesh.

#### Parameters

##### params

[`LoadTerrainParams`](../interfaces/LoadTerrainParams.md)

Elevation source and terrain options.

#### Returns

`void`

#### Throws

If coordinates, source, or options are invalid, or GPU setup fails.

#### Example

```ts
map.loadTerrain({ source: TERRAIN_TILE_SOURCES.awsTerrarium });
```

***

### loadTiles()

> **loadTiles**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:964](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L964)

Loads a tile basemap: satellite imagery or a street map fetched as the
camera moves.

Tiles use the Web Mercator grid. By default, they draw below every other layer,
so load vector layers normally and the basemap shows underneath; a
`surface` layer would cover it. Drawing needs the map origin, which the
first loaded data layer defines, or `setView()` can establish it for a
tile-only map. The source attribution is shown on the map.

Opacity and visibility change through [AutkMap.updateRenderInfo](#updaterenderinfo).

#### Parameters

##### id

`string`

Unique layer identifier.

##### params

[`LoadTilesParams`](../interfaces/LoadTilesParams.md)

Tile source and options.

#### Returns

`void`

#### Throws

If the map origin is not initialized, the layer id already exists, the tile source/options are invalid, or GPU pipeline setup fails.

#### Example

```ts
map.setView({ center: { latitude: 40.7831, longitude: -73.9712 }, zoom: 12 });
map.loadTiles('imagery', { source: TILE_SOURCES.esriWorldImagery });
```

***

### lonLatToScreen()

> **lonLatToScreen**(`longitude`, `latitude`): \[`number`, `number`\] \| `null`

Defined in: [autk-map/src/map.ts:366](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L366)

The position on the canvas of a longitude and latitude on the terrain surface (when terrain is active)
or ground plane (`z = 0`): the inverse of [screenToLonLat](#screentolonlat). Tools use it to draw geographic
points over the map as the view changes.

#### Parameters

##### longitude

`number`

Degrees.

##### latitude

`number`

Degrees.

#### Returns

\[`number`, `number`\] \| `null`

`[px, py]` in pixels from the canvas's top-left corner as displayed, possibly outside the canvas, or
  `null` when the map has no origin, the canvas is empty, the coordinates are out of CRS domain, or the point is behind the camera.

***

### onDestroy()

> **onDestroy**(`listener`): () => `void`

Defined in: [autk-map/src/map.ts:2054](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L2054)

**`Internal`**

Registers a cleanup callback invoked when `destroy()` runs.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### queueHover()

> **queueHover**(`x`, `y`, `clientX`, `clientY`): `void`

Defined in: [autk-map/src/map.ts:1454](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1454)

**`Internal`**

Queues a GPU read for the active hover layer.

#### Parameters

##### x

`number`

##### y

`number`

##### clientX

`number`

##### clientY

`number`

#### Returns

`void`

***

### removeLayer()

> **removeLayer**(`id`): `void`

Defined in: [autk-map/src/map.ts:1629](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1629)

Removes all layers matching the provided id.

#### Parameters

##### id

`string`

Layer identifier.

#### Returns

`void`

Nothing. Matching layers are removed from the map.

#### Throws

Never throws. Unknown ids are silently ignored.

***

### removeNamedSelection()

> **removeNamedSelection**(`selection`): `boolean`

Defined in: [autk-map/src/map.ts:543](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L543)

Removes a named selection group from the map and switches active selection if needed.

#### Parameters

##### selection

`NamedSelection`

#### Returns

`boolean`

***

### removeTerrain()

> **removeTerrain**(): `void`

Defined in: [autk-map/src/map.ts:1727](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1727)

Removes elevation while preserving imagery, data layers, origin, and camera.

#### Returns

`void`

***

### requestPickingFrame()

> **requestPickingFrame**(): `void`

Defined in: [autk-map/src/map.ts:2043](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L2043)

**`Internal`**

Schedules input readback; a pending scene redraw always takes priority.

#### Returns

`void`

***

### requestRender()

> **requestRender**(): `void`

Defined in: [autk-map/src/map.ts:2036](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L2036)

Schedules one frame when the map renders on demand.

Calls made before that frame runs are merged into it, so a burst of
changes is drawn once. The map already requests a frame after every change
it can observe; call this after changing anything else that affects the
picture, such as a layer's GPU resources written directly.

Does not upload changed CPU buffers or refresh cached uniforms by itself;
use the update APIs or mark the corresponding layer state dirty first.
Has no effect before `draw()`, in continuous mode, or after `destroy()`.

#### Returns

`void`

Nothing. The frame is scheduled via `requestAnimationFrame`.

#### Throws

Never throws.

#### Example

```ts
map.draw({ onDemand: true });
// ...after changing something the map cannot observe:
map.requestRender();
```

***

### resetCamera()

> **resetCamera**(): `void`

Defined in: [autk-map/src/map.ts:1897](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1897)

Resets the camera for the active render mode.

In terrain mode the camera frames the heightfield bounds; otherwise it
returns to the default flat map view.

#### Returns

`void`

Nothing. The camera state and viewport matrices are updated.

#### Throws

Never throws.

#### Example

```ts
map.resetCamera();
```

***

### resetHover()

> **resetHover**(): `void`

Defined in: [autk-map/src/map.ts:1478](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1478)

**`Internal`**

Clears transient hover state and invalidates queued and in-flight reads.

#### Returns

`void`

***

### resetTerrainTileTiming()

> **resetTerrainTileTiming**(): `void`

Defined in: [autk-map/src/map.ts:1852](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1852)

Forgets the terrain timings recorded so far, so the next ones describe one scenario.

#### Returns

`void`

Nothing; does nothing when terrain does not stream from tiles.

#### Throws

Never throws.

#### Example

```ts
map.resetTerrainTileTiming(); // then pan, then read map.getTerrainTileStats()?.timing
```

***

### screenToLonLat()

> **screenToLonLat**(`px`, `py`): \[`number`, `number`\] \| `null`

Defined in: [autk-map/src/map.ts:324](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L324)

The longitude and latitude under a position on the canvas, where the view ray meets the ground plane
(elevation 0; terrain is not followed). For tools that work on the map, such as drawing a region.

#### Parameters

##### px

`number`

Pixels from the canvas's left edge as displayed (`clientX - rect.left`).

##### py

`number`

Pixels from the canvas's top edge as displayed (`clientY - rect.top`).

#### Returns

\[`number`, `number`\] \| `null`

`[longitude, latitude]` in degrees, or `null` where the ray misses the ground: above the horizon of a
  tilted view, or past the far plane.

#### Example

```ts
canvas.addEventListener('click', event => {
    const rect = canvas.getBoundingClientRect();
    console.log(map.screenToLonLat(event.clientX - rect.left, event.clientY - rect.top) ?? 'sky');
});
```

***

### setActiveNamedSelection()

> **setActiveNamedSelection**(`selection`): `void`

Defined in: [autk-map/src/map.ts:529](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L529)

Switches the active named selection (registering it first if needed).

#### Parameters

##### selection

`NamedSelection` \| `null`

#### Returns

`void`

***

### setHover()

> **setHover**(`id`, `selection`): `void`

Defined in: [autk-map/src/map.ts:1506](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1506)

Highlights a feature as hovered, as pointer movement would, and emits `MapEvent.HOVER`.

The layer's selection is untouched, so a plot can show its hover on the map without
clearing the map's selection. Every id is highlighted; an empty list clears the hover
set through this method.

#### Parameters

##### id

`string`

Layer identifier.

##### selection

`number`[]

Feature ids to hover; `[]` clears.

#### Returns

`void`

Nothing. Unsupported, hidden, or unknown layers are ignored.

#### Throws

Never throws.

#### Example

```ts
plot.events.on(PlotEvent.HOVER, ({ selection }) => map.setHover('neighborhoods', selection));
```

***

### setLayerOrder()

> **setLayerOrder**(`ids`): `void`

Defined in: [autk-map/src/map.ts:1677](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1677)

Sets the order the map draws its layers in, bottom first.

Without one, the map draws its layers in the order by type: tile layers
first, then surface, parks, water and roads layers, then every other
layer in the order it was loaded, so a raster loaded before the roads
still covers them. With an order set:

- the layers listed are drawn in the order given;
- the layers not listed keep their order among themselves;
- a layer moves past another only when the order requires it: of the
  stacks that meet both rules, the map draws the one that reverses the
  fewest pairs of layers compared with the order by type, and of those,
  the one where each listed layer is as low as it can be.

A layer loaded later takes its place by the same rule. Buildings are
drawn with depth over the other layers wherever they are, so the order
leaves them out: listing them changes nothing. An empty list returns to
the order by type.

#### Parameters

##### ids

`string`[]

Layer ids, bottom first.

#### Returns

`void`

Nothing. The layer list and the credits, which follow the order,
are refreshed and a frame is requested.

#### Throws

Never throws.

#### Examples

```ts
map.setLayerOrder(['surface', 'heat', 'roads']); // the heat raster under the roads
```

```ts
// With surface, roads, heat and stops drawn in that order by type:
map.setLayerOrder(['stops', 'surface']);
// Drawn: stops, surface, roads, heat. Moving the surface up over the
// stops instead would reverse as many pairs, and it would draw the surface
// over the roads and the heat; the map keeps the listed layers lower.
```

***

### setSelection()

> **setSelection**(`id`, `selection`): `void`

Defined in: [autk-map/src/map.ts:1699](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1699)

Replaces the highlighted selection of a supported layer, independently of click-picking state.

#### Parameters

##### id

`string`

Layer identifier.

##### selection

`number`[]

Component ids to highlight; an empty array clears them.

#### Returns

`void`

Nothing. Unsupported layers are ignored.

#### Throws

Never throws.

***

### setSelectionTool()

> **setSelectionTool**(`tool`): `void`

Defined in: [autk-map/src/map.ts:456](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L456)

Sets the active tool of the native selection editor.

#### Parameters

##### tool

[`SelectionTool`](../type-aliases/SelectionTool.md)

#### Returns

`void`

***

### setSkipped()

> **setSkipped**(`id`, `selection`): `void`

Defined in: [autk-map/src/map.ts:1716](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1716)

Replaces the hidden components of a vector layer.

#### Parameters

##### id

`string`

Layer identifier.

##### selection

`number`[]

All component ids to hide. Pass an empty array to show all components.

#### Returns

`void`

Nothing. Non-vector layers are ignored.

#### Throws

Never throws.

***

### setTooltip()

> **setTooltip**(`layerId`, `provider`): `void`

Defined in: [autk-map/src/map.ts:1435](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1435)

Sets or removes a tooltip for a layer. It only appears while that layer is hovered.

#### Parameters

##### layerId

`string`

##### provider

[`TooltipProvider`](../type-aliases/TooltipProvider.md) \| `null`

#### Returns

`void`

***

### setView()

> **setView**(`__namedParameters`): `void`

Defined in: [autk-map/src/map.ts:268](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L268)

Sets a geographic center and zoom without loading data or changing an existing origin.
On an empty map the projected center establishes the shared origin.
Omitting the projection keeps the camera's persistent projection.

#### Parameters

##### \_\_namedParameters

[`SetViewParams`](../interfaces/SetViewParams.md)

#### Returns

`void`

#### Throws

If the center, zoom, projection, or viewport is invalid.

***

### toggleTerrainOverlayBoundsDebug()

> **toggleTerrainOverlayBoundsDebug**(): `void`

Defined in: [autk-map/src/map.ts:1944](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1944)

Toggles terrain overlay bounds debug rendering.

The call is ignored with a warning when terrain mode is disabled.

#### Returns

`void`

Nothing.

#### Throws

Never throws.

#### Example

```ts
map.toggleTerrainOverlayBoundsDebug();
```

***

### updateColorMap()

> **updateColorMap**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:1345](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1345)

Updates color-map configuration for a layer.

#### Parameters

##### id

`string`

Layer identifier.

##### params

[`UpdateColorMapParams`](../interfaces/UpdateColorMapParams.md)

Color-map update parameters.

#### Returns

`void`

Nothing. The target layer render configuration is updated in place.
A custom categorical palette on an RGB raster decodes the original RGB values once.
Later palette updates recolor the decoded classes.

#### Throws

If the layer does not exist, or if the custom palette, its domain, or RGB decoding is invalid.

***

### updateRaster()

> **updateRaster**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:1239](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1239)

Updates raster layer values and color domain.

#### Parameters

##### id

`string`

Layer identifier.

##### params

[`UpdateRasterParams`](../interfaces/UpdateRasterParams.md)

Update parameters.

#### Returns

`void`

#### Throws

If the layer does not exist, is not a raster layer, or the raster payload/bands/dimensions/range are invalid. Existing raster state is preserved on error.

***

### updateRenderInfo()

> **updateRenderInfo**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:1569](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1569)

Updates one or more render properties of a layer.

#### Parameters

##### id

`string`

Layer identifier.

##### params

[`UpdateRenderInfoParams`](../interfaces/UpdateRenderInfoParams.md) \| `Partial`\<[`LayerRenderInfo`](../interfaces/LayerRenderInfo.md)\>

Render update parameters.

#### Returns

`void`

Nothing. The target layer render state is updated in place.

#### Throws

If the layer does not exist.

***

### updateTerrainDebug()

> **updateTerrainDebug**(`options`): `void`

Defined in: [autk-map/src/map.ts:1877](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1877)

Updates debug options for the active terrain render path.

Calls before terrain mode is enabled are ignored.

#### Parameters

##### options

`Partial`\<[`TerrainDebugOptions`](../interfaces/TerrainDebugOptions.md)\>

Partial terrain debug flags to merge with existing options.

#### Returns

`void`

Nothing.

#### Throws

Never throws.

#### Example

```ts
map.updateTerrainDebug({ showMesh: true, enableCulling: false });
```

***

### updateThematic()

> **updateThematic**(`id`, `params`): `void`

Defined in: [autk-map/src/map.ts:1050](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L1050)

Updates the thematic (color-mapped) values of a layer from a feature collection.

Normalization to `[0, 1]` (required by the GPU shader) and legend label
generation are delegated to `ColorMap` based on the active layer
`colorMap` configuration.

Thematic values are aligned to rendered components through source feature
metadata captured during triangulation. When both the layer and the input
collection expose feature ids, matching is done by `feature.id`; otherwise
the update falls back to the original feature index order.

#### Parameters

##### id

`string`

Layer identifier.

##### params

[`UpdateThematicParams`](../interfaces/UpdateThematicParams.md)

Update parameters.

#### Returns

`void`

#### Throws

If the layer does not exist, does not support thematic updates, the collection is empty, feature ids are duplicated, or thematic values cannot be matched to layer components.

***

### updateUi()

> **updateUi**(`config`): `void`

Defined in: [autk-map/src/map.ts:420](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map.ts#L420)

Dynamically updates the visibility of individual floating UI elements.

Pass a boolean (`true` = menu + legend, `false` = hide all optional controls)
or a partial [MapUiConfig](../interfaces/MapUiConfig.md) patch to toggle specific elements without affecting others.

#### Parameters

##### config

`boolean` \| `Partial`\<[`MapUiConfig`](../interfaces/MapUiConfig.md)\>

#### Returns

`void`

#### Example

```ts
map.updateUi({ selection: true });
map.updateUi({ legend: false });
```
