# Type Alias: MarkContribution

> **MarkContribution** = `object`

Defined in: [types-provenance.ts:149](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L149)

Share of one rendered row produced by a set of selected source features.

`value` applies the row reducer to the selected units only, so it is directly
comparable with the row's own value on the same scale.

## Properties

### additive

> **additive**: `boolean`

Defined in: [types-provenance.ts:162](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L162)

Whether `value` is a part of `totalValue` (count, sum) or a statistic of
the selected subset that is not additive (avg, min, max).

***

### selectedUnits

> **selectedUnits**: `number`

Defined in: [types-provenance.ts:151](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L151)

Units of the row that come from selected features.

***

### totalUnits

> **totalUnits**: `number`

Defined in: [types-provenance.ts:153](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L153)

All units reduced into the row.

***

### totalValue

> **totalValue**: `number` \| `null`

Defined in: [types-provenance.ts:157](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L157)

Reducer applied to all units of the row.

***

### value

> **value**: `number` \| `null`

Defined in: [types-provenance.ts:155](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L155)

Reducer applied to the selected units, or `null` when none is selected.
