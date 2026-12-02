# Type Alias: PlotArrangeContext

> **PlotArrangeContext** = `object`

Defined in: plots/registered.ts:151

What a registered plot's `arrange` receives.

## Properties

### external

> **external**: `boolean`

Defined in: plots/registered.ts:163

Whether the current selection came from another view (the map, a linked plot).

***

### group

> **group**: `d3.Selection`\<`SVGGElement`, `unknown`, `null`, `undefined`\>

Defined in: plots/registered.ts:153

Marks group.

***

### highlighted

> **highlighted**: (`row`) => `boolean`

Defined in: plots/registered.ts:159

Whether a row's mark is highlighted (selected here, or fully by another view).

#### Parameters

##### row

[`AutkDatum`](AutkDatum.md)

#### Returns

`boolean`

***

### html

> **html**: `d3.Selection`\<`HTMLDivElement`, `unknown`, `null`, `undefined`\>

Defined in: plots/registered.ts:155

Container of HTML marks.

***

### parts

> **parts**: [`SegregatedPart`](SegregatedPart.md)[]

Defined in: plots/registered.ts:161

Rows with a selected part (a selection from another view).

***

### rows

> **rows**: [`AutkDatum`](AutkDatum.md)[]

Defined in: plots/registered.ts:157

Rendered rows, in their order.
