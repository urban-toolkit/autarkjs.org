# Function: rowwiseProvenance()

> **rowwiseProvenance**(`rows`): [`TransformProvenance`](../type-aliases/TransformProvenance.md)

Defined in: [transforms/provenance.ts:409](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/transforms/provenance.ts#L409)

Builds `D0 features → D1 rows` for presets that keep one row per feature.

## Parameters

### rows

[`Row`](../type-aliases/Row.md)[]

Output rows, each carrying the `autkIds` of its feature.

## Returns

[`TransformProvenance`](../type-aliases/TransformProvenance.md)

Transform provenance aligned with the output rows.
