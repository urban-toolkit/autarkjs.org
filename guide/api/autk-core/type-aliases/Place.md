# Type Alias: Place

> **Place** = \{ `id`: `string` \| `number`; `kind`: `"feature"`; `layer`: `string`; \} \| \{ `kind`: `"region"`; `ring`: [`Ring`](Ring.md); \}

Defined in: [selection.ts:30](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/selection.ts#L30)

A place: one feature of a layer (by its semantic id), or a region drawn on the map.
