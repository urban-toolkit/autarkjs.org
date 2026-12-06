# Class: NamedSelection

Defined in: [selection.ts:139](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L139)

A set of places and flows with a name and a color. It is what a user builds by picking and drawing; maps,
plots, and databases read it. It keeps the order things were added in, for `undo`.

## Constructors

### Constructor

> **new NamedSelection**(`_name`, `_color`): `NamedSelection`

Defined in: [selection.ts:146](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L146)

#### Parameters

##### \_name

`string`

##### \_color

`string`

#### Returns

`NamedSelection`

## Properties

### events

> `readonly` **events**: [`EventEmitter`](EventEmitter.md)\<[`NamedSelectionEvents`](../interfaces/NamedSelectionEvents.md)\>

Defined in: [selection.ts:141](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L141)

Emits [SelectionEvent.CHANGE](../enumerations/SelectionEvent.md#change) after every change.

## Accessors

### color

#### Get Signature

> **get** **color**(): `string`

Defined in: [selection.ts:157](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L157)

The CSS color that marks the selection on the map and in plots. Setting it emits [SelectionEvent.CHANGE](../enumerations/SelectionEvent.md#change).

##### Returns

`string`

#### Set Signature

> **set** **color**(`color`): `void`

Defined in: [selection.ts:158](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L158)

##### Parameters

###### color

`string`

##### Returns

`void`

***

### flows

#### Get Signature

> **get** **flows**(): readonly [`Flow`](../interfaces/Flow.md)[]

Defined in: [selection.ts:168](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L168)

Flows from one place to another, in the order they were added.

##### Returns

readonly [`Flow`](../interfaces/Flow.md)[]

***

### isEmpty

#### Get Signature

> **get** **isEmpty**(): `boolean`

Defined in: [selection.ts:171](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L171)

Whether the selection has no places and no flows.

##### Returns

`boolean`

***

### name

#### Get Signature

> **get** **name**(): `string`

Defined in: [selection.ts:149](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L149)

The label shown for the selection. Setting it emits [SelectionEvent.CHANGE](../enumerations/SelectionEvent.md#change).

##### Returns

`string`

#### Set Signature

> **set** **name**(`name`): `void`

Defined in: [selection.ts:150](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L150)

##### Parameters

###### name

`string`

##### Returns

`void`

***

### places

#### Get Signature

> **get** **places**(): readonly [`Place`](../type-aliases/Place.md)[]

Defined in: [selection.ts:165](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L165)

Places whose members are selected, in the order they were added.

##### Returns

readonly [`Place`](../type-aliases/Place.md)[]

## Methods

### addFlow()

> **addFlow**(`flow`): `boolean`

Defined in: [selection.ts:269](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L269)

Adds a flow. A flow between the same two places as one already there is ignored, even if drawn elsewhere.
Returns whether it was added.

#### Parameters

##### flow

[`Flow`](../interfaces/Flow.md)

#### Returns

`boolean`

***

### addPlace()

> **addPlace**(`place`): `boolean`

Defined in: [selection.ts:176](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L176)

Adds a place. A place equal to one already there is ignored. Returns whether it was added.

#### Parameters

##### place

[`Place`](../type-aliases/Place.md)

#### Returns

`boolean`

***

### clear()

> **clear**(): `void`

Defined in: [selection.ts:301](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L301)

Removes every place and flow. Keeps the name and color. Does nothing when already empty.

#### Returns

`void`

***

### hasFlow()

> **hasFlow**(`flow`): `boolean`

Defined in: [selection.ts:261](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L261)

Whether there is a flow between places equal to `flow.from` and `flow.to`.

#### Parameters

##### flow

`Pick`\<[`Flow`](../interfaces/Flow.md), `"from"` \| `"to"`\>

#### Returns

`boolean`

***

### hasPlace()

> **hasPlace**(`place`): `boolean`

Defined in: [selection.ts:256](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L256)

#### Parameters

##### place

[`Place`](../type-aliases/Place.md)

#### Returns

`boolean`

***

### moveRegion()

> **moveRegion**(`ring`, `delta`): `boolean`

Defined in: [selection.ts:219](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L219)

Translates a region by `[deltaLon, deltaLat]` in degrees and shifts any connected
flow endpoints and arrow anchors atomically, emitting a single change event.

Also updates flows that reference `ring` even when the region place itself is stored
in another `NamedSelection`.

#### Parameters

##### ring

[`Ring`](../type-aliases/Ring.md)

##### delta

[`LonLat`](../type-aliases/LonLat.md)

#### Returns

`boolean`

Whether a matching region place or flow endpoint was found and moved.

***

### removeFlow()

> **removeFlow**(`flow`): `boolean`

Defined in: [selection.ts:284](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L284)

Removes the flow between places equal to `flow.from` and `flow.to`. Returns whether there was one.

#### Parameters

##### flow

`Pick`\<[`Flow`](../interfaces/Flow.md), `"from"` \| `"to"`\>

#### Returns

`boolean`

***

### removePlace()

> **removePlace**(`place`, `options?`): `boolean`

Defined in: [selection.ts:190](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L190)

Removes the place equal to `place`. Returns whether there was one.
Pass `{ cascadeFlows: true }` to also remove any flows referencing that place in one change event.

#### Parameters

##### place

[`Place`](../type-aliases/Place.md)

##### options?

###### cascadeFlows?

`boolean`

#### Returns

`boolean`

***

### undo()

> **undo**(): `boolean`

Defined in: [selection.ts:289](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/selection.ts#L289)

Takes back the last place or flow added that is still there. Returns whether there was one.

#### Returns

`boolean`
