# Interface: NearConfig

Defined in: [autk-db/src/use-cases/spatial-join/interfaces.ts:20](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/use-cases/spatial-join/interfaces.ts#L20)

Configuration for the NEAR spatial predicate.

When provided, the spatial join finds features within the specified distance
rather than using geometric intersection.

## Example

```ts
const near: NearConfig = { distance: 1000, useCentroid: true };
```

## Properties

### distance

> **distance**: `number`

Defined in: [autk-db/src/use-cases/spatial-join/interfaces.ts:22](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/use-cases/spatial-join/interfaces.ts#L22)

Maximum search distance in workspace CRS units (metres in the default EPSG:3395).

***

### useCentroid?

> `optional` **useCentroid?**: `boolean`

Defined in: [autk-db/src/use-cases/spatial-join/interfaces.ts:24](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/use-cases/spatial-join/interfaces.ts#L24)

When `true`, uses centroid-to-centroid distance. Defaults to `true`.
