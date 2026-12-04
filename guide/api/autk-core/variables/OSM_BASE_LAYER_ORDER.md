# Variable: OSM\_BASE\_LAYER\_ORDER

> `const` **OSM\_BASE\_LAYER\_ORDER**: readonly [`LayerType`](../type-aliases/LayerType.md)[]

Defined in: [types-layer.ts:51](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-layer.ts#L51)

OSM base layer types in fixed bottom-up render order.

Buildings are always rendered last and are not included here.
This order is independent of the `LayerType` union definition order.
