# Type Alias: ExecutedFoldTransform

> **ExecutedFoldTransform** = `object`

Defined in: transforms/presets/fold.ts:26

Result produced by `runFold`.

## Properties

### extents

> **extents**: \[`number`, `number`\][]

Defined in: transforms/presets/fold.ts:34

Raw extent of each measure, used to rescale it.

***

### measures

> **measures**: `string`[]

Defined in: transforms/presets/fold.ts:32

Measure names, in axis order.

***

### preset

> **preset**: `"fold"`

Defined in: transforms/presets/fold.ts:28

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/fold.ts:36

Provenance `D0 features → D1 units → D2 cells`, aligned with `rows`.

***

### rows

> **rows**: [`FoldCellRow`](FoldCellRow.md)[]

Defined in: transforms/presets/fold.ts:30

One cell per category and measure, by category then measure.
