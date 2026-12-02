# Function: normalizeBuildingFeature()

> **normalizeBuildingFeature**(`feature`): `Feature`\<`GeometryCollection`\<`Geometry`\>\>

Defined in: building-feature.ts:18

Normalizes one building to its original component geometries and explicit part indices.
Does not union, repair, clone coordinates, or group independent features.
Every `parts` entry must specify its component's `geometryIndex`.

## Parameters

### feature

`Feature`\<`Geometry` \| `null`\>

A building feature with polygonal or ring geometry.

## Returns

`Feature`\<`GeometryCollection`\<`Geometry`\>\>

A new feature/properties object; component geometries retain their original references.

## Throws

If geometry, metadata or component indices are unsupported or ambiguous.
