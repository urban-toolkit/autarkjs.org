# Type Alias: CollectedBucket

> **CollectedBucket** = [`ReducedBucket`](ReducedBucket.md) & `object`

Defined in: transforms/kernel.ts:31

Reduced bucket plus the input rows that were reduced into it.

## Type Declaration

### members

> **members**: `object`[]

Counted input rows, by index in `rows`, with the value each one contributed (`1` for count).
