# Function: computeIntersectingClusterIds()

> **computeIntersectingClusterIds**(`items`): `Map`\<`string`, `number`\>

Defined in: [utils-geojson.ts:429](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/utils-geojson.ts#L429)

Computes connected components (clusters) of intersecting geometries and returns
a mapping from feature id to cluster id. The input array must contain an
application-level identifier for each geometry. Cluster ids are stable only
within a single invocation and start at 0.

## Parameters

### items

`object`[]

Geometries with application-level identifiers to cluster.

## Returns

`Map`\<`string`, `number`\>

Map from stringified feature id to cluster id (0-based).

## Example

```ts
const clusters = computeIntersectingClusterIds(features);
// clusters → Map { 'building-1' → 0, 'building-2' → 0, 'building-3' → 1 }
```
