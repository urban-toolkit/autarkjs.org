# Type Alias: BoxStatsTransformConfig

> **BoxStatsTransformConfig** = `object`

Defined in: api.ts:477

Box-stats preset config.

Groups rows by the categorical column in `PlotConfig.attributes.axis[0]`
and summarizes the numeric column in `axis[1]` with quartiles, Tukey
whiskers, and outliers. Rows with non-finite values are skipped.
Use `'@transform'` in `axis[2]` to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: api.ts:479

#### whisker?

> `optional` **whisker?**: `number`

Whisker length as a multiple of the interquartile range. Defaults to `1.5`.

***

### preset

> **preset**: `"box-stats"`

Defined in: api.ts:478
