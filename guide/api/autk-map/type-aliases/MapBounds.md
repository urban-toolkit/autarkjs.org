# Type Alias: MapBounds

> **MapBounds** = \[`minX`: `number`, `minY`: `number`, `maxX`: `number`, `maxY`: `number`\]

Defined in: [autk-map/src/api.ts:85](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/api.ts#L85)

A rectangle `[minX, minY, maxX, maxY]` in the map's workspace CRS (meters by default, as for data from `AutkDb`),
not relative to the map origin. A collection loaded with `sourceCrs` is reprojected, so its bounds are also in
the workspace CRS: convert longitude/latitude bounds with `reprojectBounds()` from autk-core.
