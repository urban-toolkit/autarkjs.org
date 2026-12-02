# Interface: RegionDrawerEvents

Defined in: autk-map/src/region-drawer.ts:45

Events of a `RegionDrawer`.

## Extends

- `Record`\<`string`, `unknown`\>

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### arrow

> **arrow**: `object`

Defined in: autk-map/src/region-drawer.ts:49

An arrow: where it starts and where it ends, as `[longitude, latitude]`.

#### from

> **from**: `LonLat`

#### to

> **to**: `LonLat`

***

### region

> **region**: `object`

Defined in: autk-map/src/region-drawer.ts:47

A polygon or rectangle: a closed ring of `[longitude, latitude]` (the last point equals the first).

#### ring

> **ring**: `Ring`
