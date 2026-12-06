# Type Alias: FilterCondition

> **FilterCondition** = `object`

Defined in: [api.ts:157](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L157)

A condition on a source feature property, used by `PlotConfig.filter`.

## Properties

### attribute

> **attribute**: `string`

Defined in: [api.ts:159](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L159)

Dot-path feature property to test.

***

### op

> **op**: `"=="` \| `"!="` \| `">"` \| `">="` \| `"<"` \| `"<="` \| `"in"` \| `"not-in"`

Defined in: [api.ts:161](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L161)

Comparison operator. Ordering operators compare numbers; equality and membership compare strings.

***

### value

> **value**: `number` \| `string` \| (`number` \| `string`)[]

Defined in: [api.ts:163](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L163)

Value to compare against; a list for `in` and `not-in`.
