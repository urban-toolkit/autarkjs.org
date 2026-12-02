# Type Alias: FilterCondition

> **FilterCondition** = `object`

Defined in: api.ts:153

A condition on a source feature property, used by `PlotConfig.filter`.

## Properties

### attribute

> **attribute**: `string`

Defined in: api.ts:155

Dot-path feature property to test.

***

### op

> **op**: `"=="` \| `"!="` \| `">"` \| `">="` \| `"<"` \| `"<="` \| `"in"` \| `"not-in"`

Defined in: api.ts:157

Comparison operator. Ordering operators compare numbers; equality and membership compare strings.

***

### value

> **value**: `number` \| `string` \| (`number` \| `string`)[]

Defined in: api.ts:159

Value to compare against; a list for `in` and `not-in`.
