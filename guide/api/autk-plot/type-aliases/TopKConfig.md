# Type Alias: TopKConfig

> **TopKConfig** = `object`

Defined in: [api.ts:169](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L169)

Top-k options, used by `PlotConfig.topK`.

## Properties

### k

> **k**: `number`

Defined in: [api.ts:171](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L171)

Number of rows to keep, ranked by value.

***

### others?

> `optional` **others?**: `boolean` \| `string`

Defined in: [api.ts:176](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L176)

Gathers the remaining rows into one extra row instead of dropping them.
`true` labels it `Others`; a string sets the label. Defaults to `false`.
