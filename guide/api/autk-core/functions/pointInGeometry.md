# Function: pointInGeometry()

> **pointInGeometry**(`pt`, `geometry`): `boolean`

Defined in: [selection.ts:370](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L370)

Whether a point is inside a GeoJSON Polygon, MultiPolygon, or GeometryCollection containing them.
Points in a hole are outside, but points on any ring (including a hole boundary) are inside (`ST_Covers`).
Other geometries contain nothing.

## Parameters

### pt

[`LonLat`](../type-aliases/LonLat.md)

### geometry

`Geometry` \| `null` \| `undefined`

## Returns

`boolean`
