# Interface: LoadTilesParams

Defined in: [autk-map/src/api.ts:249](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L249)

Parameters for loading a tile basemap with [AutkMap.loadTiles](../classes/AutkMap.md#loadtiles).

Tiles are web map tiles in the Web Mercator (EPSG:3857) grid, fetched as the
camera moves and drawn below other layers by default.

## Properties

### maxCachedTiles?

> `optional` **maxCachedTiles?**: `number`

Defined in: [autk-map/src/api.ts:260](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L260)

Positive safe integer soft cache limit. Defaults to 256. Invalid values are rejected.

***

### maxTiles?

> `optional` **maxTiles?**: `number`

Defined in: [autk-map/src/api.ts:272](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L272)

Positive safe integer cap on selected tiles; ancestor preloads add requests.
Tilted flat views prioritize foreground detail within this budget. If even the
source's lowest zoom exceeds the cap, only the nearest tiles are selected. Defaults to 64.

***

### opacity?

> `optional` **opacity?**: `number`

Defined in: [autk-map/src/api.ts:258](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L258)

Layer opacity from 0 to 1. Defaults to 1.

***

### source

> **source**: [`TileSource`](TileSource.md)

Defined in: [autk-map/src/api.ts:256](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L256)

Where the tiles come from: a preset from `TILE_SOURCES` or a custom
URL template. The attribution is required and is shown on the map, as
text or, where the source gives a URL, as a link; the caller is
responsible for following the provider's terms of use.

***

### zoomBias?

> `optional` **zoomBias?**: `number`

Defined in: [autk-map/src/api.ts:266](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L266)

Adjusts the zoom chosen for the view. Positive values favor sharper tiles
and more requests; negative values favor fewer requests.
Defaults to 0.
