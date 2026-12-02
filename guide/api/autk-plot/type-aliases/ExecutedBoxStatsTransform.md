# Type Alias: ExecutedBoxStatsTransform

> **ExecutedBoxStatsTransform** = `object`

Defined in: transforms/presets/box-stats.ts:25

Result produced by `runBoxStats`.

## Properties

### preset

> **preset**: `"box-stats"`

Defined in: transforms/presets/box-stats.ts:27

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/box-stats.ts:31

Provenance `D0 features → D1 groups → D2 box summaries`, aligned with `rows`.

***

### rows

> **rows**: [`BoxStatsRow`](BoxStatsRow.md)[]

Defined in: transforms/presets/box-stats.ts:29

One box summary per category, in first-seen order.
