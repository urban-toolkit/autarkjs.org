# Interface: GeotiffTable

Defined in: autk-db/src/interfaces.ts:167

GeoTIFF-backed raster table.

Identifies tables whose data should be treated as raster imagery rather than vector geometry.

## Extends

- [`BaseTable`](BaseTable.md)

## Properties

### bands?

> `optional` **bands?**: [`RasterBandMetadata`](RasterBandMetadata.md)[]

Defined in: autk-db/src/interfaces.ts:99

Optional raster band metadata when the table stores raster data.

#### Inherited from

[`BaseTable`](BaseTable.md).[`bands`](BaseTable.md#bands)

***

### boundingBox?

> `optional` **boundingBox?**: `BoundingBox`

Defined in: autk-db/src/interfaces.ts:97

Cached layer extent when the table contains geometry data.

#### Inherited from

[`BaseTable`](BaseTable.md).[`boundingBox`](BaseTable.md#boundingbox)

***

### columns

> **columns**: [`Column`](Column.md)[]

Defined in: autk-db/src/interfaces.ts:95

Flat schema information returned by DuckDB.

#### Inherited from

[`BaseTable`](BaseTable.md).[`columns`](BaseTable.md#columns)

***

### name

> **name**: `string`

Defined in: autk-db/src/interfaces.ts:93

Unique table name within the active workspace.

#### Inherited from

[`BaseTable`](BaseTable.md).[`name`](BaseTable.md#name)

***

### source

> **source**: `"geotiff"`

Defined in: autk-db/src/interfaces.ts:169

Marks the table as originating from the GeoTIFF loader.

#### Overrides

[`BaseTable`](BaseTable.md).[`source`](BaseTable.md#source)

***

### type

> **type**: `"raster"`

Defined in: autk-db/src/interfaces.ts:171

Fixed raster layer kind used by raster-specific rendering paths.
