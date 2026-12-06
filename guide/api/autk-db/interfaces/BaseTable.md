# Interface: BaseTable

Defined in: [autk-db/src/interfaces.ts:89](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L89)

Shared metadata stored for every table tracked by the workspace.

Provides the common contract used by all table variants regardless of source or geometry support.

## Extended by

- [`UserTable`](UserTable.md)
- [`OsmTable`](OsmTable.md)
- [`OsmLayerTable`](OsmLayerTable.md)
- [`GeojsonTable`](GeojsonTable.md)
- [`CsvTable`](CsvTable.md)
- [`JsonTable`](JsonTable.md)
- [`GeotiffTable`](GeotiffTable.md)

## Properties

### bands?

> `optional` **bands?**: [`RasterBandMetadata`](RasterBandMetadata.md)[]

Defined in: [autk-db/src/interfaces.ts:99](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L99)

Optional raster band metadata when the table stores raster data.

***

### boundingBox?

> `optional` **boundingBox?**: `BoundingBox`

Defined in: [autk-db/src/interfaces.ts:97](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L97)

Cached layer extent when the table contains geometry data.

***

### columns

> **columns**: [`Column`](Column.md)[]

Defined in: [autk-db/src/interfaces.ts:95](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L95)

Flat schema information returned by DuckDB.

***

### name

> **name**: `string`

Defined in: [autk-db/src/interfaces.ts:93](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L93)

Unique table name within the active workspace.

***

### source

> **source**: [`TableSource`](../type-aliases/TableSource.md)

Defined in: [autk-db/src/interfaces.ts:91](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L91)

Declares how the table entered the database.
