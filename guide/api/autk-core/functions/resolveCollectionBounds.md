# Function: resolveCollectionBounds()

> **resolveCollectionBounds**(`collection`): [`BoundingBox`](../interfaces/BoundingBox.md) \| `null`

Defined in: [utils-geojson.ts:64](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/utils-geojson.ts#L64)

Resolves collection bounds from geometry, falling back to a declared 2D or 3D bbox.
Geometry takes precedence; geometry-less rasters use their declared horizontal extent.

## Parameters

### collection

`FeatureCollection`\<`Geometry` \| `null`\>

## Returns

[`BoundingBox`](../interfaces/BoundingBox.md) \| `null`
