# Function: reprojectFeatureCollection()

> **reprojectFeatureCollection**(`collection`, `sourceCrs`, `targetCrs`): `FeatureCollection`\<`Geometry` \| `null`\>

Defined in: [reproject-geojson.ts:48](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/reproject-geojson.ts#L48)

Reprojects vector geometry and recomputes declared bounds without mutating the input.
Names must be known to Proj4js (or registered with registerCrs); PROJ and WKT strings also work.
EPSG:4326 uses [longitude, latitude]. Properties, IDs, and Z values are preserved.
Identical CRSs return the input. Raster band arrays are not resampled.

## Parameters

### collection

`FeatureCollection`\<`Geometry` \| `null`\>

### sourceCrs

`string`

### targetCrs

`string`

## Returns

`FeatureCollection`\<`Geometry` \| `null`\>
