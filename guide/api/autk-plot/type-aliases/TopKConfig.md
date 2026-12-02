# Type Alias: TopKConfig

> **TopKConfig** = `object`

Defined in: api.ts:165

Top-k options, used by `PlotConfig.topK`.

## Properties

### k

> **k**: `number`

Defined in: api.ts:167

Number of rows to keep, ranked by value.

***

### others?

> `optional` **others?**: `boolean` \| `string`

Defined in: api.ts:172

Gathers the remaining rows into one extra row instead of dropping them.
`true` labels it `Others`; a string sets the label. Defaults to `false`.
