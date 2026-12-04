# Function: isVectorFeatureCollection()

> **isVectorFeatureCollection**(`collection`): `collection is FeatureCollection<Geometry, GeoJsonProperties>`

Defined in: [autk-db/src/interfaces.ts:270](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/interfaces.ts#L270)

Narrows a `getLayer()` result to a vector FeatureCollection with non-null geometries.

Compact raster layers return `geometry: null` and evaluate to `false`.

## Parameters

### collection

`FeatureCollection`\<`Geometry` \| `null`, `GeoJsonProperties`\>

## Returns

`collection is FeatureCollection<Geometry, GeoJsonProperties>`
