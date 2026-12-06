# Interface: LoadCollectionConfig

Defined in: [autk-map/src/api.ts:109](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L109)

Parameters for loading a feature collection as a map layer.

When `type` is omitted, the map may infer a vector layer type from the
collection's non-null geometries. Mixed-geometry collections require an
explicit `type`. Pass `type: 'raster'` together with `property` to load a
GeoTIFF-derived raster layer.

For vector layers, `property` is optional and is used to initialize thematic
mapping immediately after the layer is created. For raster layers, `property`
selects the band array stored on the raster feature properties (for example
`band_1`).

## Properties

### buildingsZeroHeight?

> `optional` **buildingsZeroHeight?**: `boolean`

Defined in: [autk-map/src/api.ts:113](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L113)

Optional flag to preserve buildings that lack valid height metadata.

***

### rgbRange?

> `optional` **rgbRange?**: [`RasterRgbRange`](../type-aliases/RasterRgbRange.md)

Defined in: [autk-map/src/api.ts:120](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L120)

Band values that map to 0 and 255 when a raster layer is drawn as an RGB
image (`property` given as three bands). Defaults to `[0, 255]` for 8-bit
imagery and to the smallest and largest channel value of complete, finite RGB pixels otherwise.
Use `[0, 1]` explicitly for normalized floating-point imagery.
