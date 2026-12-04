# Function: generateViewOrigins()

> **generateViewOrigins**(`collection`): [`ViewOrigin`](../interfaces/ViewOrigin.md)[]

Defined in: [viewpoint.ts:67](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L67)

Derives view origins from feature geometry centroids.

## Parameters

### collection

`FeatureCollection`

GeoJSON FeatureCollection to extract origins from.

## Returns

[`ViewOrigin`](../interfaces/ViewOrigin.md)[]

Array of view origins, one per feature with a valid geometry.

## Throws

Never throws. Features without geometry are silently skipped.

## Example

```ts
const origins = generateViewOrigins(buildingsFC);
// origins → [{ collectionIndex: 0, origin: [151.2, -33.8, 0] }, ...]
```
