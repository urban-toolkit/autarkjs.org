# Type Alias: ReducedBucket

> **ReducedBucket** = `object`

Defined in: transforms/kernel.ts:17

Output of a single aggregated bucket after reduction.

## Properties

### autkIds

> **autkIds**: `number`[]

Defined in: transforms/kernel.ts:25

Merged source feature ids from all rows in this bucket, used for selection linking.

***

### count

> **count**: `number`

Defined in: transforms/kernel.ts:23

How many rows fell into this bucket.

***

### key

> **key**: `string`

Defined in: transforms/kernel.ts:19

The bucket identifier (e.g. `"2024-03"`, `"1k-2k"`).

***

### value

> **value**: `number`

Defined in: transforms/kernel.ts:21

The reduced numeric result (count, sum, avg, min, or max).
