# Interface: RenderPipelineParams

Defined in: [api.ts:110](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L110)

Parameters for the render pipeline.

## Properties

### aggregation

> **aggregation**: [`RenderAggregation`](../type-aliases/RenderAggregation.md)

Defined in: [api.ts:115](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L115)

Reduction strategy applied after rendering.

***

### camera?

> `optional` **camera?**: [`RenderCameraOptions`](RenderCameraOptions.md)

Defined in: [api.ts:121](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L121)

Optional camera controls.

***

### coordinateOrigin?

> `optional` **coordinateOrigin?**: \[`number`, `number`\]

Defined in: [api.ts:127](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L127)

Shared x/y coordinate origin for mesh and camera precision. Defaults to the viewpoints' origin.
Reuse the same origin when comparing scenes or different subsets of one viewpoint collection.

***

### layers

> **layers**: [`RenderLayer`](RenderLayer.md)[]

Defined in: [api.ts:112](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L112)

Geometry layers rendered from each sampled camera.

***

### tileSize?

> `optional` **tileSize?**: `number`

Defined in: [api.ts:130](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L130)

Tile resolution in pixels; must be a positive integer multiple of 8.

#### Default

```ts
64
```

***

### viewpoints

> **viewpoints**: [`RenderViewpoints`](RenderViewpoints.md)

Defined in: [api.ts:118](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L118)

Viewpoint collection and origin/sampling strategy used for the render pass.
