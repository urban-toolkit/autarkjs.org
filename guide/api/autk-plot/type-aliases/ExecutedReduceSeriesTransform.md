# Type Alias: ExecutedReduceSeriesTransform

> **ExecutedReduceSeriesTransform** = `object`

Defined in: transforms/presets/reduce-series.ts:24

Result produced by `runReduceSeries`.

## Properties

### preset

> **preset**: `"reduce-series"`

Defined in: transforms/presets/reduce-series.ts:26

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/reduce-series.ts:30

Provenance `D0 features → D1 series points → D2 buckets`, aligned with `rows`.

***

### rows

> **rows**: [`ReduceSeriesBucketRow`](ReduceSeriesBucketRow.md)[]

Defined in: transforms/presets/reduce-series.ts:28

Reduced series rows ready for downstream plot rendering.
