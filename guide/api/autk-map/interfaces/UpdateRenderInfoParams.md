# Interface: UpdateRenderInfoParams

Defined in: autk-map/src/api.ts:344

Parameters for updating one or more render properties of a layer.

Use this to patch render-state fields such as visibility, opacity, picking,
or other supported layer render flags without rebuilding the layer.

## Properties

### renderInfo

> **renderInfo**: `Partial`\<[`LayerRenderInfo`](LayerRenderInfo.md)\>

Defined in: autk-map/src/api.ts:348

Partial render-state patch applied to the target layer.
