# Interface: CsvTable

Defined in: autk-db/src/interfaces.ts:143

CSV table that may remain tabular or expose renderable geometry.

Represents comma-separated data and can become a point, polyline, or polygon layer when geometry columns are configured during loading.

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

> **source**: `"csv"`

Defined in: autk-db/src/interfaces.ts:145

Marks the table as originating from the CSV loader.

#### Overrides

[`BaseTable`](BaseTable.md).[`source`](BaseTable.md#source)

***

### type?

> `optional` **type?**: `"background"` \| `"surface"` \| `"parks"` \| `"water"` \| `"roads"` \| `"buildings"` \| `"points"` \| `"polygons"` \| `"polylines"` \| `"tiles"`

Defined in: autk-db/src/interfaces.ts:147

Optional renderable layer type when geometry columns were materialized during CSV loading.
