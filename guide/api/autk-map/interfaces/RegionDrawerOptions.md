# Interface: RegionDrawerOptions

Defined in: [autk-map/src/region-drawer.ts:31](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/region-drawer.ts#L31)

Options of a `RegionDrawer`.

## Properties

### color?

> `optional` **color?**: () => `string`

Defined in: [autk-map/src/region-drawer.ts:33](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/region-drawer.ts#L33)

Stroke and fill of the shape being drawn. Called on every redraw, so it can follow a selection's color.

#### Returns

`string`
