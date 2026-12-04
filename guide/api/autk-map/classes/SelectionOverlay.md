# Class: SelectionOverlay

Defined in: [autk-map/src/selection-overlay.ts:122](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L122)

Interactive overlay rendering flow arrows and coordinating terrain-accurate selection editing over `AutkMap`.

## Constructors

### Constructor

> **new SelectionOverlay**(`map`, `host`, `callbacks?`): `SelectionOverlay`

Defined in: [autk-map/src/selection-overlay.ts:155](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L155)

#### Parameters

##### map

[`AutkMap`](AutkMap.md)

##### host

`HTMLElement`

##### callbacks?

###### createPopulatedSelection?

(`populate`) => `NamedSelection`

###### onStatus?

(`message`) => `void`

###### onToolChange?

(`tool`) => `void`

###### onVisualChange?

() => `void`

###### previewColor?

() => `string`

#### Returns

`SelectionOverlay`

## Accessors

### tool

#### Get Signature

> **get** **tool**(): [`SelectionTool`](../type-aliases/SelectionTool.md)

Defined in: [autk-map/src/selection-overlay.ts:209](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L209)

Currently active editing tool.

##### Returns

[`SelectionTool`](../type-aliases/SelectionTool.md)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [autk-map/src/selection-overlay.ts:316](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L316)

Tears down the overlay, internal drawer, and all listeners.

#### Returns

`void`

***

### getRegionVisualState()

> **getRegionVisualState**(`selection`, `ring`): `SelectionRegionVisualState`

Defined in: [autk-map/src/selection-overlay.ts:214](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L214)

Returns live drag/delete-hover visual overrides for a region so WebGPU layers stay synchronized.

#### Parameters

##### selection

`NamedSelection`

##### ring

`Ring`

#### Returns

`SelectionRegionVisualState`

***

### handlePointerCancel()

> **handlePointerCancel**(`event`): `boolean`

Defined in: [autk-map/src/selection-overlay.ts:512](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L512)

Handles a document `pointercancel` from `MouseEvents`. Returns `true` when cancelling a region drag.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handlePointerDown()

> **handlePointerDown**(`event`): `boolean`

Defined in: [autk-map/src/selection-overlay.ts:409](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L409)

Handles a canvas `pointerdown` from `MouseEvents`. Returns `true` when consumed by move/delete.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handlePointerMove()

> **handlePointerMove**(`event`): `boolean`

Defined in: [autk-map/src/selection-overlay.ts:443](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L443)

Handles a document `pointermove` from `MouseEvents`. Returns `true` while dragging a region.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### handlePointerUp()

> **handlePointerUp**(`event`): `boolean`

Defined in: [autk-map/src/selection-overlay.ts:490](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L490)

Handles a document `pointerup` from `MouseEvents`. Returns `true` when finishing a region drag.

#### Parameters

##### event

`PointerEvent`

#### Returns

`boolean`

***

### render()

> **render**(): `void`

Defined in: [autk-map/src/selection-overlay.ts:262](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L262)

Renders all committed flow arrows synchronously (regions render natively in WebGPU).

#### Returns

`void`

***

### scheduleRender()

> **scheduleRender**(): `void`

Defined in: [autk-map/src/selection-overlay.ts:251](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L251)

Schedules a coalesced redraw of all committed flow arrows.

#### Returns

`void`

***

### setTool()

> **setTool**(`tool`): `void`

Defined in: [autk-map/src/selection-overlay.ts:231](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-map/src/selection-overlay.ts#L231)

Switches the active selection editor tool.

#### Parameters

##### tool

[`SelectionTool`](../type-aliases/SelectionTool.md)

#### Returns

`void`
