# Type Alias: TopKConfig

> **TopKConfig** = `object`

Defined in: [api.ts:169](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L169)

Top-k options, used by `PlotConfig.topK`.

## Properties

### k

> **k**: `number`

Defined in: [api.ts:171](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L171)

Number of rows to keep, ranked by value.

***

### others?

> `optional` **others?**: `boolean` \| `string`

Defined in: [api.ts:176](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L176)

Gathers the remaining rows into one extra row instead of dropping them.
`true` labels it `Others`; a string sets the label. Defaults to `false`.
