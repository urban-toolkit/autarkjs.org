# Interface: RegionDrawerOptions

Defined in: [autk-map/src/region-drawer.ts:31](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/region-drawer.ts#L31)

Options of a `RegionDrawer`.

## Properties

### color?

> `optional` **color?**: () => `string`

Defined in: [autk-map/src/region-drawer.ts:33](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/region-drawer.ts#L33)

Stroke and fill of the shape being drawn. Called on every redraw, so it can follow a selection's color.

#### Returns

`string`
