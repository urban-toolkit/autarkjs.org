# Type Alias: ProvenanceId

> **ProvenanceId** = `string`

Defined in: [types-provenance.ts:9](https://github.com/urban-toolkit/autark/blob/c26f005fa68f8cec9052aed3038afc04eac36e09/autk-plot/src/types-provenance.ts#L9)

Entity id inside a provenance graph.

Ids are prefixed by entity kind so they never collide across stages,
e.g. `feature:0`, `bin:4`, `aggregate:4`, `mark:aggregate:4`.
