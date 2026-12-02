# Interface: RawQueryParams

Defined in: autk-db/src/use-cases/raw-query/interfaces.ts:6

## Properties

### output

> **output**: `object`

Defined in: autk-db/src/use-cases/raw-query/interfaces.ts:8

#### source?

> `optional` **source?**: [`TableSource`](../type-aliases/TableSource.md)

Optional: identify the origin/source of this new table

#### tableName?

> `optional` **tableName?**: `string`

#### tableType?

> `optional` **tableType?**: `LayerType`

Optional: semantic layer type of this new table

#### type

> **type**: `"CREATE_TABLE"` \| `"RETURN_OBJECT"`

***

### query

> **query**: `string`

Defined in: autk-db/src/use-cases/raw-query/interfaces.ts:7
