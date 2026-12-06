# Type Alias: ProvenanceCardinality

> **ProvenanceCardinality** = `"1:1"` \| `"N:1"` \| `"1:N"` \| `"N:N"` \| `"empty"`

Defined in: [types-provenance.ts:32](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-provenance.ts#L32)

Cardinality of a relation, from the maximum fan-out and fan-in of its pairs.
`empty` marks a relation without pairs (e.g. a line chart with no events).
