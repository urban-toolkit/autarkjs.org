# Function: createCoordinateTransform()

> **createCoordinateTransform**(`sourceCrs`, `targetCrs`): (`position`) => `Position`

Defined in: [crs.ts:82](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/crs.ts#L82)

Builds a reusable horizontal transformation for a collection or batch of positions.
Input CRSs may be registered names, PROJ strings, or WKT. Coordinates always use x/y
(longitude/latitude for geographic CRSs). Z and other trailing values are preserved;
this API does not perform vertical-datum transformations or raster resampling.

## Parameters

### sourceCrs

`string`

### targetCrs

`string`

## Returns

(`position`) => `Position`
