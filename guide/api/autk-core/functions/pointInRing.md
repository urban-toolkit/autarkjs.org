# Function: pointInRing()

> **pointInRing**(`pt`, `ring`): `boolean`

Defined in: [selection.ts:361](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L361)

Whether a point is inside a closed ring (even-odd rule). Points on the ring count as inside,
matching OGC `ST_Covers` boundary semantics.

## Parameters

### pt

[`LonLat`](../type-aliases/LonLat.md)

### ring

`number`[][]

## Returns

`boolean`
