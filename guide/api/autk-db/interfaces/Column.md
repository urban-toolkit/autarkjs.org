# Interface: Column

Defined in: [autk-db/src/interfaces.ts:63](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L63)

Describes a single table column as reported by DuckDB.

Keeps schema metadata small and stable for UI rendering and query planning.

## Properties

### name

> **name**: `string`

Defined in: [autk-db/src/interfaces.ts:65](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L65)

Stable column name used in queries and result objects.

***

### type

> **type**: `string`

Defined in: [autk-db/src/interfaces.ts:67](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L67)

Database type string returned for the column.
