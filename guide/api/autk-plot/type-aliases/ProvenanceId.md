# Type Alias: ProvenanceId

> **ProvenanceId** = `string`

Defined in: [types-provenance.ts:9](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L9)

Entity id inside a provenance graph.

Ids are prefixed by entity kind so they never collide across stages,
e.g. `feature:0`, `bin:4`, `aggregate:4`, `mark:aggregate:4`.
