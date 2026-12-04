# Interface: PlaceColumns

Defined in: [autk-db/src/selection-sql.ts:32](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/selection-sql.ts#L32)

Where one named place of a row is, such as a taxi trip's pickup.
- `location` holds scalar `[x, y]` columns (default CRS `'EPSG:4326'`).
- `geometry` holds a DuckDB `GEOMETRY` column (default CRS [DEFAULT\_WORKSPACE\_CRS](../variables/DEFAULT_WORKSPACE_CRS.md)).
- `crs` overrides the coordinate system of `location` or `geometry` when transforming WGS84 region rings.
- `links` maps a layer name to the column holding the id of that layer's feature the row belongs to.

## Properties

### crs?

> `optional` **crs?**: `string`

Defined in: [autk-db/src/selection-sql.ts:35](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/selection-sql.ts#L35)

***

### geometry?

> `optional` **geometry?**: `string`

Defined in: [autk-db/src/selection-sql.ts:34](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/selection-sql.ts#L34)

***

### links?

> `optional` **links?**: `Record`\<`string`, `string`\>

Defined in: [autk-db/src/selection-sql.ts:36](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/selection-sql.ts#L36)

***

### location?

> `optional` **location?**: \[`lon`: `string`, `lat`: `string`\]

Defined in: [autk-db/src/selection-sql.ts:33](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/selection-sql.ts#L33)
