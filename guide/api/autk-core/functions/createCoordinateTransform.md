# Function: createCoordinateTransform()

> **createCoordinateTransform**(`sourceCrs`, `targetCrs`): (`position`) => `Position`

Defined in: [crs.ts:79](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/crs.ts#L79)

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
