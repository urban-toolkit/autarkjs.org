# Type Alias: ExecutedSortTransform

> **ExecutedSortTransform** = `object`

Defined in: transforms/presets/sort.ts:20

Result produced by `runSort`.

## Properties

### preset

> **preset**: `"sort"`

Defined in: transforms/presets/sort.ts:22

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/sort.ts:26

Provenance `D0 features → D1 rows` (one-to-one), aligned with `rows`.

***

### rows

> **rows**: [`AutkDatum`](AutkDatum.md)[]

Defined in: transforms/presets/sort.ts:24

Sorted rows preserving their original `autkIds` provenance.
