# Function: image()

> **image**(`relation`, `sources`): `string`[]

Defined in: [provenance/relations.ts:94](https://github.com/urban-toolkit/autark/blob/c26f005fa68f8cec9052aed3038afc04eac36e09/autk-plot/src/provenance/relations.ts#L94)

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
