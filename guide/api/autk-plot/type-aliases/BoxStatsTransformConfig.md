# Type Alias: BoxStatsTransformConfig

> **BoxStatsTransformConfig** = `object`

Defined in: [api.ts:481](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L481)

Box-stats preset config.

Groups rows by the categorical column in `PlotConfig.attributes.axis[0]`
and summarizes the numeric column in `axis[1]` with quartiles, Tukey
whiskers, and outliers. Rows with non-finite values are skipped.
Use `'@transform'` in `axis[2]` to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:483](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L483)

#### whisker?

> `optional` **whisker?**: `number`

Whisker length as a multiple of the interquartile range. Defaults to `1.5`.

***

### preset

> **preset**: `"box-stats"`

Defined in: [api.ts:482](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L482)
