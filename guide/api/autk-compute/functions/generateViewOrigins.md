# Function: generateViewOrigins()

> **generateViewOrigins**(`collection`): [`ViewOrigin`](../interfaces/ViewOrigin.md)[]

Defined in: [viewpoint.ts:67](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-compute/src/viewpoint.ts#L67)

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
