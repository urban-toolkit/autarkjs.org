# Type Alias: ExecutedBinningHexTransform

> **ExecutedBinningHexTransform** = `object`

Defined in: transforms/presets/binning-hex.ts:25

Result produced by `runBinningHex`.

## Properties

### extent

> **extent**: `object`

Defined in: transforms/presets/binning-hex.ts:31

Data extent mapped to the pixel area inset by `radius`, `[min, max]` per axis.

#### x

> **x**: \[`number`, `number`\]

#### y

> **y**: \[`number`, `number`\]

***

### preset

> **preset**: `"binning-hex"`

Defined in: transforms/presets/binning-hex.ts:27

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/binning-hex.ts:35

Provenance `D0 features → D1 hexagons → D2 aggregates`, aligned with `rows`.

***

### radius

> **radius**: `number`

Defined in: transforms/presets/binning-hex.ts:33

Hexagon radius in pixels.

***

### rows

> **rows**: [`BinningHexRow`](BinningHexRow.md)[]

Defined in: transforms/presets/binning-hex.ts:29

Aggregated hexagon rows ready for hexbin rendering.
