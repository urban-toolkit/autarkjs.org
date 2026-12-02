# Type Alias: BinningHexRow

> **BinningHexRow** = `object`

Defined in: transforms/presets/binning-hex.ts:39

A single aggregated hexagon ready for plot rendering.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/binning-hex.ts:51

Merged source feature ids from all rows in this hexagon, used for selection linking.

***

### count

> **count**: `number`

Defined in: transforms/presets/binning-hex.ts:49

How many rows fell into this hexagon.

***

### cx

> **cx**: `number`

Defined in: transforms/presets/binning-hex.ts:43

Center x in pixels of the binned area.

***

### cy

> **cy**: `number`

Defined in: transforms/presets/binning-hex.ts:45

Center y in pixels of the binned area, growing downward.

***

### label

> **label**: `string`

Defined in: transforms/presets/binning-hex.ts:41

Readable hexagon label: its center in data units, e.g. `"12M · 20k"`.

***

### value

> **value**: `number`

Defined in: transforms/presets/binning-hex.ts:47

The reduced numeric result (count, sum, avg, min, or max) for this hexagon.
