# Interface: RegionDrawerEvents

Defined in: [autk-map/src/region-drawer.ts:45](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/region-drawer.ts#L45)

Events of a `RegionDrawer`.

## Extends

- `Record`\<`string`, `unknown`\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### arrow

> **arrow**: `object`

Defined in: [autk-map/src/region-drawer.ts:49](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/region-drawer.ts#L49)

An arrow: where it starts and where it ends, as `[longitude, latitude]`.

#### from

> **from**: `LonLat`

#### to

> **to**: `LonLat`

***

### region

> **region**: `object`

Defined in: [autk-map/src/region-drawer.ts:47](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/region-drawer.ts#L47)

A polygon or rectangle: a closed ring of `[longitude, latitude]` (the last point equals the first).

#### ring

> **ring**: `Ring`
