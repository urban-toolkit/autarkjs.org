# Interface: RenderPipelineParams

Defined in: api.ts:110

Parameters for the render pipeline.

## Properties

### aggregation

> **aggregation**: [`RenderAggregation`](../type-aliases/RenderAggregation.md)

Defined in: api.ts:115

Reduction strategy applied after rendering.

***

### camera?

> `optional` **camera?**: [`RenderCameraOptions`](RenderCameraOptions.md)

Defined in: api.ts:121

Optional camera controls.

***

### coordinateOrigin?

> `optional` **coordinateOrigin?**: \[`number`, `number`\]

Defined in: api.ts:127

Shared x/y coordinate origin for mesh and camera precision. Defaults to the viewpoints' origin.
Reuse the same origin when comparing scenes or different subsets of one viewpoint collection.

***

### layers

> **layers**: [`RenderLayer`](RenderLayer.md)[]

Defined in: api.ts:112

Geometry layers rendered from each sampled camera.

***

### tileSize?

> `optional` **tileSize?**: `number`

Defined in: api.ts:130

Tile resolution in pixels; must be a positive integer multiple of 8.

#### Default

```ts
64
```

***

### viewpoints

> **viewpoints**: [`RenderViewpoints`](RenderViewpoints.md)

Defined in: api.ts:118

Viewpoint collection and origin/sampling strategy used for the render pass.
