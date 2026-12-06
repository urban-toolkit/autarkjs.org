# Interface: MapOptions

Defined in: [autk-map/src/api.ts:47](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L47)

Construction options for a map instance.

## Properties

### crs?

> `optional` **crs?**: `string`

Defined in: [autk-map/src/api.ts:49](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L49)

Workspace CRS understood by Proj4js; defaults to the same EPSG:3395 CRS as AutkDb.

***

### selectionColor?

> `optional` **selectionColor?**: `string`

Defined in: [autk-map/src/api.ts:51](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L51)

Fixed color for automatically created selections and drawing previews; omitted uses the selection palette.

***

### showUi?

> `optional` **showUi?**: `boolean` \| [`MapUiConfig`](MapUiConfig.md)

Defined in: [autk-map/src/api.ts:58](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L58)

Floating UI controls to display.
- `true` (default): shows `{ menu: true, legend: true, selection: false }`.
- `false`: hides all optional controls (the credit strip always remains).
- `MapUiConfig`: enables only keys explicitly set to `true` (omitted keys default to `false`).
