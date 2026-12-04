# Interface: TileLayerOptions

Defined in: [autk-map/src/layer-tiles.ts:34](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L34)

Options for a [TileLayer](../classes/TileLayer.md).

## Extends

- [`TileSelectionOptions`](TileSelectionOptions.md)

## Properties

### crs?

> `optional` **crs?**: `string`

Defined in: [autk-map/src/layer-tiles.ts:38](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L38)

Coordinate system of the map. Defaults to `'EPSG:3395'`.

***

### maxCachedTiles?

> `optional` **maxCachedTiles?**: `number`

Defined in: [autk-map/src/layer-tiles.ts:40](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L40)

Tiles kept in memory. Defaults to 256.

***

### maxDistanceInHeights?

> `optional` **maxDistanceInHeights?**: `number`

Defined in: [autk-map/src/tile-selection.ts:70](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/tile-selection.ts#L70)

Farthest ground distance, in multiples of the camera height, that the
selection reaches. Must be positive. Defaults to 20.

#### Inherited from

[`TileSelectionOptions`](TileSelectionOptions.md).[`maxDistanceInHeights`](TileSelectionOptions.md#maxdistanceinheights)

***

### maxTiles?

> `optional` **maxTiles?**: `number`

Defined in: [autk-map/src/tile-selection.ts:65](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/tile-selection.ts#L65)

Most tiles in one selection. Defaults to 64.

#### Inherited from

[`TileSelectionOptions`](TileSelectionOptions.md).[`maxTiles`](TileSelectionOptions.md#maxtiles)

***

### source

> **source**: [`TileSource`](TileSource.md)

Defined in: [autk-map/src/layer-tiles.ts:36](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/layer-tiles.ts#L36)

Where the tiles come from.

***

### zoomBias?

> `optional` **zoomBias?**: `number`

Defined in: [autk-map/src/tile-selection.ts:63](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/tile-selection.ts#L63)

Added to the chosen zoom: positive for sharper tiles, negative for fewer. Defaults to 0.

#### Inherited from

[`TileSelectionOptions`](TileSelectionOptions.md).[`zoomBias`](TileSelectionOptions.md#zoombias)
