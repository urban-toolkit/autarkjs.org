# Function: image()

> **image**(`relation`, `sources`): `string`[]

Defined in: [provenance/relations.ts:94](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/provenance/relations.ts#L94)

Returns the distinct targets reached from the given sources.

## Parameters

### relation

[`ProvenancePair`](../type-aliases/ProvenancePair.md)[]

Relation to query.

### sources

`Iterable`\<`string`\>

Source ids.

## Returns

`string`[]

Reached target ids, in first-reached order.
