# Type Alias: ReduceBucketsOptions

> **ReduceBucketsOptions** = `object`

Defined in: [transforms/kernel.ts:37](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L37)

Aggregation options shared by `reduceBuckets` and `collectBuckets`.

## Properties

### bucketOf

> **bucketOf**: (`row`) => `string` \| `null`

Defined in: [transforms/kernel.ts:41](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L41)

Assigns a bucket key to each row; return `null` to skip the row.

#### Parameters

##### row

[`Row`](Row.md)

#### Returns

`string` \| `null`

***

### reducer

> **reducer**: [`TransformReducer`](TransformReducer.md)

Defined in: [transforms/kernel.ts:45](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L45)

Aggregation strategy applied within each bucket.

***

### rows

> **rows**: [`Row`](Row.md)[]

Defined in: [transforms/kernel.ts:39](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L39)

Input rows to aggregate.

***

### valueOf?

> `optional` **valueOf?**: (`row`) => `number` \| `null`

Defined in: [transforms/kernel.ts:43](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L43)

Optional numeric extractor used for non-count reducers.

#### Parameters

##### row

[`Row`](Row.md)

#### Returns

`number` \| `null`
