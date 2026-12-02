# Type Alias: ExecutedCumulativeTransform

> **ExecutedCumulativeTransform** = `object`

Defined in: transforms/presets/cumulative.ts:30

Result produced by `runCumulative`.

## Properties

### numeric

> **numeric**: `boolean`

Defined in: transforms/presets/cumulative.ts:36

Whether the column is numeric, so bars have numeric upper edges.

***

### preset

> **preset**: `"cumulative"`

Defined in: transforms/presets/cumulative.ts:32

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/cumulative.ts:40

Provenance `D0 features → D1 bins → D2 points`, aligned with `rows`.

***

### rows

> **rows**: [`CumulativeRow`](CumulativeRow.md)[]

Defined in: transforms/presets/cumulative.ts:34

Bars, then cumulative points, both in bar order.

***

### total

> **total**: `number`

Defined in: transforms/presets/cumulative.ts:38

Sum of all bar values, the value of the last point.
