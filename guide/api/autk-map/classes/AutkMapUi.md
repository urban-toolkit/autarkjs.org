# Class: AutkMapUi

Defined in: [autk-map/src/map-ui.ts:80](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L80)

Floating DOM UI controller for an `AutkMap` instance.

`AutkMapUi` builds lightweight overlay controls in the map canvas container
and keeps them synchronized with the current layer stack and render state.
It exposes methods for building and tearing down the UI, responding to map
resize and layer lifecycle events, and updating legend and performance
displays.

## Example

```ts
const map = new AutkMap(canvas);
await map.init();

map.ui.changeActiveLayer(map.layerManager.layers[0] ?? null);
```

## Constructors

### Constructor

> **new AutkMapUi**(`map`): `AutkMapUi`

Defined in: [autk-map/src/map-ui.ts:122](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L122)

Creates a UI controller bound to a map instance.

The UI is not inserted into the DOM until [buildUi](#buildui) is called.

#### Parameters

##### map

[`AutkMap`](AutkMap.md)

Parent map whose canvas, layers, and update APIs are used by the UI.

#### Returns

`AutkMapUi`

## Accessors

### activeLayer

#### Get Signature

> **get** **activeLayer**(): [`Layer`](Layer.md) \| `null`

Defined in: [autk-map/src/map-ui.ts:131](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L131)

Layer currently used for legend display and pick activation.

##### Returns

[`Layer`](Layer.md) \| `null`

#### Set Signature

> **set** **activeLayer**(`layer`): `void`

Defined in: [autk-map/src/map-ui.ts:133](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L133)

Sets the cached active layer reference used by legend synchronization.

##### Parameters

###### layer

[`Layer`](Layer.md) \| `null`

##### Returns

`void`

***

### map

#### Get Signature

> **get** **map**(): [`AutkMap`](AutkMap.md)

Defined in: [autk-map/src/map-ui.ts:127](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L127)

Parent map reference.

##### Returns

[`AutkMap`](AutkMap.md)

#### Set Signature

> **set** **map**(`map`): `void`

Defined in: [autk-map/src/map-ui.ts:129](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L129)

Updates the parent map reference used by subsequent UI operations.

##### Parameters

###### map

[`AutkMap`](AutkMap.md)

##### Returns

`void`

## Methods

### applyConfig()

> **applyConfig**(`config`): `void`

Defined in: [autk-map/src/map-ui.ts:317](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L317)

Applies per-element UI visibility settings, building enabled panels lazily
and hiding disabled panels without losing map state.

#### Parameters

##### config

`Required`\<[`MapUiConfig`](../interfaces/MapUiConfig.md)\>

#### Returns

`void`

***

### buildBranding()

> **buildBranding**(): `void`

Defined in: [autk-map/src/map-ui.ts:225](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L225)

Adds linked Autark and provider credits at the bottom left. Branding is
independent of `showUi`; only the credit strip intercepts pointer events.

#### Returns

`void`

***

### buildUi()

> **buildUi**(`config?`): `void`

Defined in: [autk-map/src/map-ui.ts:309](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L309)

Builds the map UI overlays according to the active UI configuration.

Calling `buildUi()` directly without arguments builds the default menu and
legend controls (preserving backward compatibility); `AutkMap` calls
[applyConfig](#applyconfig) with its resolved [MapUiConfig](../interfaces/MapUiConfig.md).

#### Parameters

##### config?

`Required`\<[`MapUiConfig`](../interfaces/MapUiConfig.md)\>

Optional per-element UI configuration.

#### Returns

`void`

Ensures the enabled UI DOM structure exists for the current map.

***

### changeActiveLayer()

> **changeActiveLayer**(`layer`): `void`

Defined in: [autk-map/src/map-ui.ts:281](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L281)

Activates a layer for picking without overriding an explicit legend selection.

The provided layer is first validated against the current layer manager.
When a valid layer is found, this method makes picking exclusive by
disabling `isClick` on every other registered layer before enabling it on
the selected one. Unless the user explicitly chose a legend, the legend
follows the picking layer.

Calls with `null` or with a layer object that is no longer the currently
registered instance are ignored.

#### Parameters

##### layer

[`Layer`](Layer.md) \| `null`

Layer to activate.

#### Returns

`void`

Updates layer render state and refreshes the legend when activation succeeds.

***

### destroy()

> **destroy**(): `void`

Defined in: [autk-map/src/map-ui.ts:533](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L533)

Removes all UI DOM nodes, listeners, and cached UI state.

After teardown, the instance retains only its map reference. Calling
[buildUi](#buildui) again recreates the UI from scratch.

#### Returns

`void`

Detaches injected elements and clears cached element references.

***

### handleLayerRemoved()

> **handleLayerRemoved**(`layerId`): `void`

Defined in: [autk-map/src/map-ui.ts:588](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L588)

Clears active-layer UI state after a layer is removed from the map.

If the removed layer was the current active layer, the cached reference is
cleared before the legend visibility is recomputed.

#### Parameters

##### layerId

`string`

Identifier of the removed layer.

#### Returns

`void`

Synchronizes legend visibility with the remaining layer state.

***

### handleResize()

> **handleResize**(): `void`

Defined in: [autk-map/src/map-ui.ts:146](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L146)

Repositions floating UI elements to match the canvas location.

This should be called after canvas size or page layout changes so the
menu, submenu, legend, and performance overlay remain anchored to the
correct corners of the map container.

#### Returns

`void`

Updates the inline position styles of any UI elements that have been built.

***

### refreshLayerList()

> **refreshLayerList**(): `void`

Defined in: [autk-map/src/map-ui.ts:623](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L623)

Rebuilds the layer list when visible layer state changes.

This method is intended to be called after updates to render flags such as
`isSkip`, `isClick`, or `isColorMap`. To avoid unnecessary DOM work, the
list is repopulated only while the submenu is currently visible.

#### Returns

`void`

Re-renders the visible layer rows when the submenu is open.

***

### refreshLegend()

> **refreshLegend**(`layer`): `void`

Defined in: [autk-map/src/map-ui.ts:605](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L605)

Refreshes legend state after layer render settings change.

If the provided layer is still registered and has color-map rendering
enabled, it becomes the active legend layer unless the user has explicitly
selected a legend (or none). Refreshing data or colors preserves that choice.

#### Parameters

##### layer

[`Layer`](Layer.md) \| `null`

Layer whose legend-related state may have changed.

#### Returns

`void`

Recomputes legend visibility and content for the current active layer.

***

### refreshSelectionUi()

> **refreshSelectionUi**(): `void`

Defined in: [autk-map/src/map-ui.ts:364](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L364)

Synchronizes the vertical icon rail (draw tools and move/undo/delete controls).

#### Returns

`void`

***

### setAttribution()

> **setAttribution**(`credits`): `void`

Defined in: [autk-map/src/map-ui.ts:249](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L249)

Sets the data-provider credits shown beside the Autark link. An empty list
removes provider credits while retaining Autark's credit.

#### Parameters

##### credits

readonly (`string` \| [`TileCredit`](../interfaces/TileCredit.md))[]

Credits to show, as plain strings or `{ text, url }` entries.

#### Returns

`void`

***

### setSelectionStatus()

> **setSelectionStatus**(`message`): `void`

Defined in: [autk-map/src/map-ui.ts:356](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L356)

Updates the selection panel tooltip/aria status without rendering an intrusive flyout bubble.

#### Parameters

##### message

`string` \| `null`

#### Returns

`void`

***

### updatePerformance()

> **updatePerformance**(`fps`, `frameTimeMs`): `void`

Defined in: [autk-map/src/map-ui.ts:571](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/map-ui.ts#L571)

Updates the on-screen performance overlay.

If the performance overlay has not been created, the call is ignored.

#### Parameters

##### fps

`number`

Smoothed frames-per-second value to display.

##### frameTimeMs

`number`

Frame time in milliseconds to display.

#### Returns

`void`

Updates the overlay contents when the performance UI is enabled.
