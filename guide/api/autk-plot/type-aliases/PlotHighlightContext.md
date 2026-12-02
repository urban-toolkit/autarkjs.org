# Type Alias: PlotHighlightContext

> **PlotHighlightContext** = `object`

Defined in: plots/registered.ts:191

What a plot's own custom highlight (`highlight` as a function) receives.

## Properties

### color

> **color**: `string`

Defined in: plots/registered.ts:199

Default color of the selected part.

***

### colorOf

> **colorOf**: (`row`) => `string`

Defined in: plots/registered.ts:201

Selected part color for a row, preserving its series color when grouped.

#### Parameters

##### row

[`AutkDatum`](AutkDatum.md)

#### Returns

`string`

***

### drawAuto

> **drawAuto**: () => `void`

Defined in: plots/registered.ts:203

Draws the parts with the inferred highlight (or the one `draw` returns), for a function that adds to them.

#### Returns

`void`

***

### group

> **group**: `d3.Selection`\<`SVGGElement`, `unknown`, `null`, `undefined`\>

Defined in: plots/registered.ts:193

Marks group; previous partial elements were already removed.

***

### marksOf

> **marksOf**: (`row`) => `SVGGraphicsElement`[]

Defined in: plots/registered.ts:197

Mark elements of a row.

#### Parameters

##### row

[`AutkDatum`](AutkDatum.md)

#### Returns

`SVGGraphicsElement`[]

***

### parts

> **parts**: [`SegregatedPart`](SegregatedPart.md)[]

Defined in: plots/registered.ts:195

Selected part of each row: its datum, mark id, and fraction in `[0, 1]`.
