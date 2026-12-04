# Type Alias: Binning2dTransformConfig

> **Binning2dTransformConfig** = `object`

Defined in: [api.ts:243](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L243)

Binning-2d preset config.

The x and y columns are read from `PlotConfig.attributes.axis[0]` and `axis[1]`.
Use `'@transform'` in `PlotConfig.attributes.color` to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:245](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L245)

#### binsX?

> `optional` **binsX?**: `number`

Number of bins for the x axis when quantitative. Defaults to `10`.

#### binsY?

> `optional` **binsY?**: `number`

Number of bins for the y axis when quantitative. Defaults to `10`.

#### reducer?

> `optional` **reducer?**: [`TransformReducer`](TransformReducer.md)

Reducer applied within each cell. Defaults to `'count'`.

#### value?

> `optional` **value?**: `string`

Feature property to aggregate for non-count reducers. Required when `reducer` is not `'count'`.

***

### preset

> **preset**: `"binning-2d"`

Defined in: [api.ts:244](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L244)
