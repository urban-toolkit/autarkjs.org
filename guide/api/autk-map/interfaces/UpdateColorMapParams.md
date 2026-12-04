# Interface: UpdateColorMapParams

Defined in: [autk-map/src/api.ts:334](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/api.ts#L334)

Parameters for patching a layer's color-map configuration.

The provided object is treated as a partial patch and merged into the layer's
existing color-map state rather than replacing the full configuration.

## Properties

### colorMap

> **colorMap**: `ColorMapOptions`

Defined in: [autk-map/src/api.ts:338](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/api.ts#L338)

Partial color-map patch merged with the existing layer color-map state.
