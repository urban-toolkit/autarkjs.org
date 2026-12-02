# Type Alias: ReduceSeriesBucketRow

> **ReduceSeriesBucketRow** = `object`

Defined in: transforms/presets/reduce-series.ts:34

A single reduce-series bucket row ready for plot rendering.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/presets/reduce-series.ts:42

Merged source feature ids represented by the bucket.

***

### bucket

> **bucket**: `string`

Defined in: transforms/presets/reduce-series.ts:36

Timestamp or index key identifying the reduced bucket.

***

### count

> **count**: `number`

Defined in: transforms/presets/reduce-series.ts:40

Number of source points collapsed into the bucket.

***

### value

> **value**: `number`

Defined in: transforms/presets/reduce-series.ts:38

Reduced numeric result for the bucket.
