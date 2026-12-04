# Class: TileLayer

Defined in: [autk-map/src/layer-tiles.ts:107](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L107)

Layer that draws tiles from a [TileSource](../interfaces/TileSource.md).

## Extends

- [`Layer`](Layer.md)

## Constructors

### Constructor

> **new TileLayer**(`layerInfo`, `layerRenderInfo`, `options`, `getOrigin`): `TileLayer`

Defined in: [autk-map/src/layer-tiles.ts:133](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L133)

Creates a tile layer. GPU resources are created later, by [createPipeline](#createpipeline).

#### Parameters

##### layerInfo

[`LayerInfo`](../interfaces/LayerInfo.md)

Layer identity and order.

##### layerRenderInfo

[`LayerRenderInfo`](../interfaces/LayerRenderInfo.md)

Initial render state; only `opacity` and `isSkip` apply.

##### options

[`TileLayerOptions`](../interfaces/TileLayerOptions.md)

Source and tuning.

##### getOrigin

() => readonly `number`[] \| `undefined`

Reads the map origin when drawing. Returns `undefined` until the map has one.

#### Returns

`TileLayer`

#### Throws

If the source is invalid or the CRS is not supported.

#### Overrides

[`Layer`](Layer.md).[`constructor`](Layer.md#constructor)

## Accessors

### attribution

#### Get Signature

> **get** **attribution**(): readonly [`TileCredit`](../interfaces/TileCredit.md)[]

Defined in: [autk-map/src/layer-tiles.ts:166](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L166)

Credits the provider asks for, with links where the provider gives them.

##### Returns

readonly [`TileCredit`](../interfaces/TileCredit.md)[]

***

### layerInfo

#### Get Signature

> **get** **layerInfo**(): [`LayerInfo`](../interfaces/LayerInfo.md)

Defined in: [autk-map/src/layer.ts:91](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L91)

Layer identity and ordering metadata.

##### Returns

[`LayerInfo`](../interfaces/LayerInfo.md)

The current layer metadata object.

#### Inherited from

[`Layer`](Layer.md).[`layerInfo`](Layer.md#layerinfo)

***

### layerRenderInfo

#### Get Signature

> **get** **layerRenderInfo**(): [`LayerRenderInfo`](../interfaces/LayerRenderInfo.md)

Defined in: [autk-map/src/layer.ts:98](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L98)

Current render configuration and interaction flags.

##### Returns

[`LayerRenderInfo`](../interfaces/LayerRenderInfo.md)

The current mutable render-state object for this layer.

#### Inherited from

[`Layer`](Layer.md).[`layerRenderInfo`](Layer.md#layerrenderinfo)

***

### pendingTiles

#### Get Signature

> **get** **pendingTiles**(): `number`

Defined in: [autk-map/src/layer-tiles.ts:200](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L200)

Tiles waiting or loading, for diagnostics and tests.

##### Returns

`number`

***

### pickingRevision

#### Get Signature

> **get** **pickingRevision**(): `number`

Defined in: [autk-map/src/layer.ts:40](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L40)

Changes when geometry or per-feature visibility changes picking pixels.

##### Returns

`number`

#### Inherited from

[`Layer`](Layer.md).[`pickingRevision`](Layer.md#pickingrevision)

***

### source

#### Get Signature

> **get** **source**(): [`ResolvedTileSource`](../interfaces/ResolvedTileSource.md)

Defined in: [autk-map/src/layer-tiles.ts:161](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L161)

The resolved tile source.

##### Returns

[`ResolvedTileSource`](../interfaces/ResolvedTileSource.md)

***

### stats

#### Get Signature

> **get** **stats**(): [`TileLayerStats`](../interfaces/TileLayerStats.md)

Defined in: [autk-map/src/layer-tiles.ts:171](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L171)

What the layer is doing now: the last selection, the requests and the cache. Cheap to read; does not trigger rendering.

##### Returns

[`TileLayerStats`](../interfaces/TileLayerStats.md)

***

### supportsColorMap

#### Get Signature

> **get** **supportsColorMap**(): `boolean`

Defined in: [autk-map/src/layer-tiles.ts:204](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L204)

Whether scalar/thematic coloring and its legend apply to the current payload.

##### Returns

`boolean`

#### Overrides

[`Layer`](Layer.md).[`supportsColorMap`](Layer.md#supportscolormap)

***

### supportsHighlight

#### Get Signature

> **get** **supportsHighlight**(): `boolean`

Defined in: [autk-map/src/layer.ts:81](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L81)

Indicates whether this layer supports feature highlighting.

Highlight support is used together with picking and explicit highlight
updates to control per-feature emphasis during rendering.

##### Returns

`boolean`

`true` when highlight state can be updated for this layer.

#### Inherited from

[`Layer`](Layer.md).[`supportsHighlight`](Layer.md#supportshighlight)

***

### supportsPicking

#### Get Signature

> **get** **supportsPicking**(): `boolean`

Defined in: [autk-map/src/layer.ts:71](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L71)

Indicates whether this layer supports picking interactions.

Subclasses override this when they implement a picking pass and expose
stable component ids that can be resolved back to features.

##### Returns

`boolean`

`true` when picking is supported for this layer.

#### Inherited from

[`Layer`](Layer.md).[`supportsPicking`](Layer.md#supportspicking)

## Methods

### createPipeline()

> **createPipeline**(`renderer`): `void`

Defined in: [autk-map/src/layer-tiles.ts:206](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L206)

Initializes GPU resources and pipeline objects for this layer.

This is called once the renderer is available and should allocate any
pipeline state, buffers, bind groups, or other GPU resources required by
the concrete layer implementation.

#### Parameters

##### renderer

[`Renderer`](Renderer.md)

Active renderer instance.

#### Returns

`void`

Initializes the layer so it can participate in subsequent render
passes.

#### Overrides

[`Layer`](Layer.md).[`createPipeline`](Layer.md#createpipeline)

***

### destroy()

> **destroy**(): `void`

Defined in: [autk-map/src/layer-tiles.ts:349](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L349)

Releases resources owned by this layer.

#### Returns

`void`

Releases any layer-owned resources. The base implementation does nothing.

#### Throws

Never throws.

#### Overrides

[`Layer`](Layer.md).[`destroy`](Layer.md#destroy)

***

### makeLayerDataDirty()

> **makeLayerDataDirty**(): `void`

Defined in: [autk-map/src/layer.ts:161](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L161)

Marks layer data buffers as stale for the next render pass.

#### Returns

`void`

Causes subclasses to refresh geometry-dependent GPU resources.

#### Throws

Never throws.

#### Inherited from

[`Layer`](Layer.md).[`makeLayerDataDirty`](Layer.md#makelayerdatadirty)

***

### makeLayerRenderInfoDirty()

> **makeLayerRenderInfoDirty**(): `void`

Defined in: [autk-map/src/layer.ts:173](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L173)

Marks render uniforms and render-state as stale for the next render pass.

#### Returns

`void`

Causes subclasses to refresh GPU-side render-state.

#### Throws

Never throws.

#### Inherited from

[`Layer`](Layer.md).[`makeLayerRenderInfoDirty`](Layer.md#makelayerrenderinfodirty)

***

### prepareRender()

> **prepareRender**(`camera`, `targetViewport?`, `terrain?`): `void`

Defined in: [autk-map/src/layer-tiles.ts:266](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L266)

Runs any offscreen or prepass work required before the shared main pass.

Subclasses can override this to perform preparation steps that must occur
before `renderPass`, such as updating intermediate render targets or other
camera-dependent precomputations.

#### Parameters

##### camera

`Camera`

##### targetViewport?

readonly \[`number`, `number`\]

##### terrain?

[`TerrainImageryDetail`](../interfaces/TerrainImageryDetail.md)

#### Returns

`void`

Performs any layer-specific pre-render work. The base
implementation does nothing.

#### Overrides

[`Layer`](Layer.md).[`prepareRender`](Layer.md#preparerender)

***

### renderPass()

> **renderPass**(`camera`, `passEncoder`): `void`

Defined in: [autk-map/src/layer-tiles.ts:324](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L324)

Executes the regular render pass for this layer.

Implementations should encode draw commands for the main shared render
pass using the current camera state and any synchronized layer resources.

#### Parameters

##### camera

`Camera`

Active camera used to compute view/projection transforms.

##### passEncoder

`GPURenderPassEncoder`

Render-pass encoder for the active main pass.

#### Returns

`void`

Encodes this layer's draw commands into the provided render pass.

#### Overrides

[`Layer`](Layer.md).[`renderPass`](Layer.md#renderpass)

***

### renderPickingPass()

> **renderPickingPass**(`_camera`, `_passEncoder?`): `void`

Defined in: [autk-map/src/layer.ts:233](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L233)

Executes the picking render pass.

Layers that support picking can override this to render feature or
component ids into an offscreen target for hit-testing. The base
implementation is a no-op.

#### Parameters

##### \_camera

`Camera`

Active camera used to compute view/projection transforms.

##### \_passEncoder?

`GPURenderPassEncoder`

#### Returns

`void`

Renders picking data when supported. Otherwise does nothing.

#### Inherited from

[`Layer`](Layer.md).[`renderPickingPass`](Layer.md#renderpickingpass)

***

### renderTerrainUnderlay()

> **renderTerrainUnderlay**(`camera`, `passEncoder`): `void`

Defined in: [autk-map/src/layer-tiles.ts:338](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L338)

Paints the flat imagery behind the terrain mesh with independent per-draw GPU buffers.

#### Parameters

##### camera

`Camera`

##### passEncoder

`GPURenderPassEncoder`

#### Returns

`void`

***

### setChangeListener()

> **setChangeListener**(`listener`): `void`

Defined in: [autk-map/src/layer.ts:153](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L153)

Registers the callback run whenever this layer marks itself dirty.

`AutkMap` uses it to schedule a frame in on-demand mode. Pass `null` to
remove the callback.

#### Parameters

##### listener

(() => `void`) \| `null`

Callback run after each dirty mark, or `null`.

#### Returns

`void`

Nothing.

#### Throws

Never throws.

#### Inherited from

[`Layer`](Layer.md).[`setChangeListener`](Layer.md#setchangelistener)

***

### setSelection()

> **setSelection**(`_ids`): `void`

Defined in: [autk-map/src/layer.ts:245](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L245)

Replaces the highlighted feature selection.

Layers that support highlighting should interpret the provided component
ids according to their own feature-to-component mapping. The base
implementation is a no-op.

#### Parameters

##### \_ids

`number`[]

Component ids to highlight.

#### Returns

`void`

Updates highlight state when supported. Otherwise does nothing.

#### Inherited from

[`Layer`](Layer.md).[`setSelection`](Layer.md#setselection)

***

### setSkipped()

> **setSkipped**(`_ids`): `void`

Defined in: [autk-map/src/layer.ts:257](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L257)

Applies a skip mask to the provided component ids.

Layers can override this to suppress rendering for selected components.
The base implementation is a no-op.

#### Parameters

##### \_ids

`number`[]

Component ids to skip during rendering.

#### Returns

`void`

Updates the layer's skip mask when supported. Otherwise does
nothing.

#### Inherited from

[`Layer`](Layer.md).[`setSkipped`](Layer.md#setskipped)

***

### updateLayerInfo()

> **updateLayerInfo**(`info`): `void`

Defined in: [autk-map/src/layer.ts:107](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer.ts#L107)

Updates layer metadata and marks geometry-dependent resources dirty.

#### Parameters

##### info

`Partial`\<[`LayerInfo`](../interfaces/LayerInfo.md)\>

Partial metadata patch to merge into `layerInfo`.

#### Returns

`void`

Marks layer data as stale for the next render cycle.

#### Throws

Never throws.

#### Inherited from

[`Layer`](Layer.md).[`updateLayerInfo`](Layer.md#updatelayerinfo)

***

### updateLayerRenderInfo()

> **updateLayerRenderInfo**(`info`): `void`

Defined in: [autk-map/src/layer-tiles.ts:251](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L251)

Updates render state. Hiding the layer cancels the work that was in
progress, because a hidden layer is skipped by the render loop and would
otherwise keep requesting and retrying tiles nobody sees. Ready textures are
kept, so showing the layer again draws at once and loads only what is missing.

#### Parameters

##### info

`Partial`\<[`LayerRenderInfo`](../interfaces/LayerRenderInfo.md)\>

#### Returns

`void`

#### Overrides

[`Layer`](Layer.md).[`updateLayerRenderInfo`](Layer.md#updatelayerrenderinfo)
