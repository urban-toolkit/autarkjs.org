# Type Alias: FoldTransformConfig

> **FoldTransformConfig** = `object`

Defined in: [api.ts:418](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L418)

Fold preset config.

Reads a categorical column (`PlotConfig.attributes.axis[0]`) and one or more
numeric measures (`axis[1…]`). Each row unfolds into one unit per measure
(`1:N`), and units are reduced per category and measure (`N:1`).
Use `'@transform'` after the measures to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:420](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L420)

#### normalize?

> `optional` **normalize?**: `boolean`

Rescales each measure to `[0, 1]` over all rows before reducing. Defaults to `true`.

#### reducer?

> `optional` **reducer?**: [`TransformReducer`](TransformReducer.md)

Reducer applied within each category and measure. Defaults to `'avg'`.

***

### preset

> **preset**: `"fold"`

Defined in: [api.ts:419](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L419)
