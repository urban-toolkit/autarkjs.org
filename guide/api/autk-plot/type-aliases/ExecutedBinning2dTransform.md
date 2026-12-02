# Type Alias: ExecutedBinning2dTransform

> **ExecutedBinning2dTransform** = `object`

Defined in: transforms/presets/binning-2d.ts:23

Result produced by `runBinning2d`.

## Properties

### preset

> **preset**: `"binning-2d"`

Defined in: transforms/presets/binning-2d.ts:25

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/binning-2d.ts:29

Provenance `D0 features → D1 cells → D2 aggregates`, aligned with `rows`.

***

### rows

> **rows**: [`Binning2dCellRow`](Binning2dCellRow.md)[]

Defined in: transforms/presets/binning-2d.ts:27

Aggregated cell rows ready for downstream heat-matrix rendering.
