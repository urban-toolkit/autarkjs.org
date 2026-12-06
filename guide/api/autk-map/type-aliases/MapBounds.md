# Type Alias: MapBounds

> **MapBounds** = \[`minX`: `number`, `minY`: `number`, `maxX`: `number`, `maxY`: `number`\]

Defined in: [autk-map/src/api.ts:85](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L85)

A rectangle `[minX, minY, maxX, maxY]` in the map's workspace CRS (meters by default, as for data from `AutkDb`),
not relative to the map origin. A collection loaded with `sourceCrs` is reprojected, so its bounds are also in
the workspace CRS: convert longitude/latitude bounds with `reprojectBounds()` from autk-core.
