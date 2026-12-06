# Interface: UpdateColorMapParams

Defined in: [autk-map/src/api.ts:343](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L343)

Parameters for patching a layer's color-map configuration.

The provided object is treated as a partial patch and merged into the layer's
existing color-map state rather than replacing the full configuration.

## Properties

### colorMap

> **colorMap**: `ColorMapOptions`

Defined in: [autk-map/src/api.ts:347](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L347)

Partial color-map patch merged with the existing layer color-map state.
