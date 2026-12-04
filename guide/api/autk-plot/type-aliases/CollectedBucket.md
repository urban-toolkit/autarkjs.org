# Type Alias: CollectedBucket

> **CollectedBucket** = [`ReducedBucket`](ReducedBucket.md) & `object`

Defined in: [transforms/kernel.ts:31](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/kernel.ts#L31)

Reduced bucket plus the input rows that were reduced into it.

## Type Declaration

### members

> **members**: `object`[]

Counted input rows, by index in `rows`, with the value each one contributed (`1` for count).
