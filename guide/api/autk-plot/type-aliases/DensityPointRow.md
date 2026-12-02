# Type Alias: DensityPointRow

> **DensityPointRow** = `object`

Defined in: transforms/presets/density.ts:47

One grid point of one group's density curve.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/density.ts:59

Features whose kernel reaches the point, used for selection linking.

***

### group

> **group**: `string`

Defined in: transforms/presets/density.ts:49

Group of the curve, `''` without a group column.

***

### index

> **index**: `number`

Defined in: transforms/presets/density.ts:51

Position of the point in its curve.

***

### label

> **label**: `string`

Defined in: transforms/presets/density.ts:55

Readable label: the group and the value.

***

### value

> **value**: `number`

Defined in: transforms/presets/density.ts:57

Estimated density at the point.

***

### x

> **x**: `number`

Defined in: transforms/presets/density.ts:53

Value of the numeric column at the point.
