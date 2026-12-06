# Interface: LoadTerrainParams

Defined in: [autk-map/src/api.ts:279](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L279)

Parameters for loading elevation tiles or a normalized terrain raster.
The workspace CRS comes from the map constructor and must be metre-based.

## Properties

### composeBudgetMs?

> `optional` **composeBudgetMs?**: `number`

Defined in: [autk-map/src/api.ts:309](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L309)

Milliseconds of terrain composition per frame before the rest waits for the next frame (default 4; `Infinity` for no limit).

***

### levels?

> `optional` **levels?**: `number`

Defined in: [autk-map/src/api.ts:292](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L292)

Nested windows of height samples around the view, finest first; each covers
twice the area of the one before. Fewer are used when the source has too few
zoom levels. Defaults to 6, at most 8.

***

### maxCachedTiles?

> `optional` **maxCachedTiles?**: `number`

Defined in: [autk-map/src/api.ts:301](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L301)

Elevation tiles kept in memory. Defaults to 128.

***

### overlaySize?

> `optional` **overlaySize?**: `number`

Defined in: [autk-map/src/api.ts:311](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L311)

Draped-layer overlay edge in pixels, from 64 to 4096. Defaults to 2048 for tiles and 4096 for raster terrain.

***

### source

> **source**: [`TerrainTileSource`](TerrainTileSource.md) \| [`TerrainRasterSource`](TerrainRasterSource.md)

Defined in: [autk-map/src/api.ts:286](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L286)

Elevation tile descriptor or normalized raster and band property. Tile attribution
is shown on the map; the caller is responsible for following the provider's terms.

***

### validation?

> `optional` **validation?**: `false` \| [`ElevationValidationOptions`](ElevationValidationOptions.md)

Defined in: [autk-map/src/api.ts:281](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L281)

Conservative, region-independent elevation validation. Enabled by default; false preserves raw heights.

***

### verticalScale?

> `optional` **verticalScale?**: `number`

Defined in: [autk-map/src/api.ts:307](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L307)

Multiplies every height. Heights are metres while the map plane is
EPSG:3395 metres, which are stretched by about `1/cos(latitude)`, as are
building heights, so the default keeps them consistent. Defaults to 1.

***

### windowSize?

> `optional` **windowSize?**: `number`

Defined in: [autk-map/src/api.ts:294](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L294)

Samples along each window edge, an even number. Defaults to 512.

***

### zoomBias?

> `optional` **zoomBias?**: `number`

Defined in: [autk-map/src/api.ts:299](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L299)

Added to the finest zoom (14, or the source's `maxZoom` when lower).
Negative values give coarser terrain and fewer requests. Defaults to 0.
