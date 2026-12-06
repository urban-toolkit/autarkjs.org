# Function: reduceBuckets()

> **reduceBuckets**(`options`): [`ReducedBucket`](../type-aliases/ReducedBucket.md)[]

Defined in: [transforms/kernel.ts:63](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/transforms/kernel.ts#L63)

Groups rows into keyed buckets and reduces each bucket to a single value.

## Parameters

### options

[`ReduceBucketsOptions`](../type-aliases/ReduceBucketsOptions.md)

Aggregation configuration with `rows`, `bucketOf`, `valueOf`, and `reducer`.

## Returns

[`ReducedBucket`](../type-aliases/ReducedBucket.md)[]

Reduced buckets with merged `autkIds` for selection linking.

## Throws

If the reducer is not one of count, sum, avg, min, max. Rows with null keys or non-finite
values are skipped.

## Example

```ts
const buckets = reduceBuckets({
  rows: data,
  bucketOf: row => String(row.category),
  valueOf: row => row.amount,
  reducer: 'sum',
});
```
