# Interface: MapOptions

Defined in: autk-map/src/api.ts:47

Construction options for a map instance.

## Properties

### crs?

> `optional` **crs?**: `string`

Defined in: autk-map/src/api.ts:49

Workspace CRS understood by Proj4js; defaults to the same EPSG:3395 CRS as AutkDb.

***

### showUi?

> `optional` **showUi?**: `boolean` \| [`MapUiConfig`](MapUiConfig.md)

Defined in: autk-map/src/api.ts:56

Floating UI controls to display.
- `true` (default): shows `{ menu: true, legend: true, selection: false }`.
- `false`: hides all optional controls (the credit strip always remains).
- `MapUiConfig`: enables only keys explicitly set to `true` (omitted keys default to `false`).
