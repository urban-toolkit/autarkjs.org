# Function: isVectorFeatureCollection()

> **isVectorFeatureCollection**(`collection`): `collection is FeatureCollection<Geometry, GeoJsonProperties>`

Defined in: [autk-db/src/interfaces.ts:270](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L270)

Narrows a `getLayer()` result to a vector FeatureCollection with non-null geometries.

Compact raster layers return `geometry: null` and evaluate to `false`.

## Parameters

### collection

`FeatureCollection`\<`Geometry` \| `null`, `GeoJsonProperties`\>

## Returns

`collection is FeatureCollection<Geometry, GeoJsonProperties>`
