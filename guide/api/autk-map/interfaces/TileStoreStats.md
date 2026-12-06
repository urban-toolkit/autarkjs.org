# Interface: TileStoreStats

Defined in: [autk-map/src/tile-store.ts:53](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L53)

Counters and queue state of a TileStore.

## Properties

### cachedTiles

> **cachedTiles**: `number`

Defined in: [autk-map/src/tile-store.ts:61](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L61)

Tiles holding a loaded value.

***

### cacheLimit

> **cacheLimit**: `number`

Defined in: [autk-map/src/tile-store.ts:63](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L63)

Soft limit on the number of tiles held.

***

### cacheReuses

> **cacheReuses**: `number`

Defined in: [autk-map/src/tile-store.ts:57](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L57)

Times a tile became wanted again while its value was still held, so no request was needed.

***

### evictions

> **evictions**: `number`

Defined in: [autk-map/src/tile-store.ts:59](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L59)

Values dropped because the cache needed room. Teardown is not counted.

***

### inFlight

> **inFlight**: `number`

Defined in: [autk-map/src/tile-store.ts:67](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L67)

Requests loading right now.

***

### queued

> **queued**: `number`

Defined in: [autk-map/src/tile-store.ts:69](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L69)

Requests ready to start, waiting for a free slot.

***

### readyBytes

> **readyBytes**: `number`

Defined in: [autk-map/src/tile-store.ts:65](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L65)

Sum of `sizeOf` over the held values.

***

### requests

> **requests**: `number`

Defined in: [autk-map/src/tile-store.ts:55](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L55)

Load attempts started over the store's lifetime, retries included. Says nothing about network transfers: the browser may answer from its HTTP cache.

***

### waitingRetries

> **waitingRetries**: `number`

Defined in: [autk-map/src/tile-store.ts:71](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/tile-store.ts#L71)

Tiles waiting out a retry delay, in the loader or in the store's cooldown.
