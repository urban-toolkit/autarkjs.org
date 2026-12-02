# Interface: TileSelectionOptions

Defined in: autk-map/src/tile-selection.ts:61

Tuning for selectTiles. Values that are not finite numbers are ignored.

## Extended by

- [`TileLayerOptions`](TileLayerOptions.md)

## Properties

### maxDistanceInHeights?

> `optional` **maxDistanceInHeights?**: `number`

Defined in: autk-map/src/tile-selection.ts:70

Farthest ground distance, in multiples of the camera height, that the
selection reaches. Must be positive. Defaults to 20.

***

### maxTiles?

> `optional` **maxTiles?**: `number`

Defined in: autk-map/src/tile-selection.ts:65

Most tiles in one selection. Defaults to 64.

***

### zoomBias?

> `optional` **zoomBias?**: `number`

Defined in: autk-map/src/tile-selection.ts:63

Added to the chosen zoom: positive for sharper tiles, negative for fewer. Defaults to 0.
