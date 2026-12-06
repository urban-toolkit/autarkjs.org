# Interface: TileSelectionOptions

Defined in: [autk-map/src/tile-selection.ts:61](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-selection.ts#L61)

Tuning for selectTiles. Values that are not finite numbers are ignored.

## Extended by

- [`TileLayerOptions`](TileLayerOptions.md)

## Properties

### maxDistanceInHeights?

> `optional` **maxDistanceInHeights?**: `number`

Defined in: [autk-map/src/tile-selection.ts:70](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-selection.ts#L70)

Farthest ground distance, in multiples of the camera height, that the
selection reaches. Must be positive. Defaults to 20.

***

### maxTiles?

> `optional` **maxTiles?**: `number`

Defined in: [autk-map/src/tile-selection.ts:65](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-selection.ts#L65)

Most tiles in one selection. Defaults to 64.

***

### zoomBias?

> `optional` **zoomBias?**: `number`

Defined in: [autk-map/src/tile-selection.ts:63](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-selection.ts#L63)

Added to the chosen zoom: positive for sharper tiles, negative for fewer. Defaults to 0.
