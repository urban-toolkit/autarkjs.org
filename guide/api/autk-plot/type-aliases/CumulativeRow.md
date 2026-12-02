# Type Alias: CumulativeRow

> **CumulativeRow** = `object`

Defined in: transforms/presets/cumulative.ts:44

A bar (one value, bin, or category) or a cumulative point after it.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/cumulative.ts:60

Merged source feature ids, used for selection linking.

***

### count

> **count**: `number`

Defined in: transforms/presets/cumulative.ts:58

Rows counted by the bar, or up to this bar for points.

***

### index

> **index**: `number`

Defined in: transforms/presets/cumulative.ts:48

Position in bar order.

***

### kind

> **kind**: `"bar"` \| `"point"`

Defined in: transforms/presets/cumulative.ts:46

Row kind discriminator.

***

### label

> **label**: `string`

Defined in: transforms/presets/cumulative.ts:50

Readable label: the category, value, or bin range of the bar.

***

### share

> **share**: `number`

Defined in: transforms/presets/cumulative.ts:56

`value` over the total of all bars, in `[0, 1]`.

***

### upper

> **upper**: `number` \| `null`

Defined in: transforms/presets/cumulative.ts:52

Upper edge of the bar for numeric columns, `null` otherwise.

***

### value

> **value**: `number`

Defined in: transforms/presets/cumulative.ts:54

Bar value, or accumulated value up to this bar for points.
