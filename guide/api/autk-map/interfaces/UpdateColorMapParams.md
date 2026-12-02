# Interface: UpdateColorMapParams

Defined in: autk-map/src/api.ts:331

Parameters for patching a layer's color-map configuration.

The provided object is treated as a partial patch and merged into the layer's
existing color-map state rather than replacing the full configuration.

## Properties

### colorMap

> **colorMap**: `ColorMapOptions`

Defined in: autk-map/src/api.ts:335

Partial color-map patch merged with the existing layer color-map state.
