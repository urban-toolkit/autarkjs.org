# Type Alias: ProvenanceId

> **ProvenanceId** = `string`

Defined in: types-provenance.ts:9

Entity id inside a provenance graph.

Ids are prefixed by entity kind so they never collide across stages,
e.g. `feature:0`, `bin:4`, `aggregate:4`, `mark:aggregate:4`.
