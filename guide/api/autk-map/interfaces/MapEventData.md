# Interface: MapEventData

Defined in: autk-map/src/types-events.ts:41

Payload emitted for feature picking and hover events.

The payload extends the shared selection data shape with the identifier of
the layer that produced the hit results.

## Extends

- `SelectionData`

## Properties

### layerId

> **layerId**: `string`

Defined in: autk-map/src/types-events.ts:43

Identifier of the layer that emitted the event.

***

### selection

> **selection**: `number`[]

Defined in: autk-core/dist/event-emitter.d.cts:20

Source feature indices included in the current selection.

#### Inherited from

`SelectionData.selection`

***

### source?

> `optional` **source?**: `"pointer"` \| `"api"`

Defined in: autk-map/src/types-events.ts:48

Where a HOVER event came from: pointer movement or `setHover`.
Consumers that mirror pointer hover should ignore `api` echoes.
