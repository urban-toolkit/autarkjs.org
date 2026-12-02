# Type Alias: ExecutedBinningEventsTransform

> **ExecutedBinningEventsTransform** = `object`

Defined in: transforms/presets/binning-events.ts:22

Result produced by `runBinningEvents`.

## Properties

### preset

> **preset**: `"binning-events"`

Defined in: transforms/presets/binning-events.ts:24

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/binning-events.ts:28

Provenance `D0 features → D1 events → D2 buckets`, aligned with `rows`.

***

### rows

> **rows**: [`BinningEventsBucketRow`](BinningEventsBucketRow.md)[]

Defined in: transforms/presets/binning-events.ts:26

Event bucket rows ready for downstream plot rendering.
