# Type Alias: Place

> **Place** = \{ `id`: `string` \| `number`; `kind`: `"feature"`; `layer`: `string`; \} \| \{ `kind`: `"region"`; `ring`: [`Ring`](Ring.md); \}

Defined in: [selection.ts:30](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L30)

A place: one feature of a layer (by its semantic id), or a region drawn on the map.
