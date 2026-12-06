# Type Alias: BinningEventsTransformConfig

> **BinningEventsTransformConfig** = `object`

Defined in: [api.ts:264](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L264)

Binning-events preset config.

The events array column is read from `PlotConfig.attributes.axis[0]`.
Use `'@transform'` in `axis[1]` to mark the output slot.
`timestamp` and `value` are sub-fields within each event object.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:266](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L266)

#### reducer?

> `optional` **reducer?**: [`TransformReducer`](TransformReducer.md)

Reducer applied within each bucket. Defaults to `'count'`.

#### resolution?

> `optional` **resolution?**: [`TransformResolution`](TransformResolution.md)

Granularity of the time buckets. Defaults to `'month'`.

#### timestamp?

> `optional` **timestamp?**: `string`

Field within each event object that holds the timestamp. Defaults to `'timestamp'`.

#### value?

> `optional` **value?**: `string`

Field within each event object used for non-count reducers. Defaults to `'value'`.

***

### preset

> **preset**: `"binning-events"`

Defined in: [api.ts:265](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/api.ts#L265)
