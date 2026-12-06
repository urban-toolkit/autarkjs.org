# Interface: NamedSelectionEventData

Defined in: [autk-map/src/types-events.ts:54](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/types-events.ts#L54)

Payload emitted when named selection groups or their contents change on the map.

## Properties

### active

> **active**: `NamedSelection` \| `null`

Defined in: [autk-map/src/types-events.ts:56](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/types-events.ts#L56)

Currently active named selection, or `null` when none is active.

***

### changed

> **changed**: `NamedSelection` \| `null`

Defined in: [autk-map/src/types-events.ts:60](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/types-events.ts#L60)

Selection that triggered the event, or `null` when only the active selection changed.

***

### selections

> **selections**: readonly `NamedSelection`[]

Defined in: [autk-map/src/types-events.ts:58](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/types-events.ts#L58)

All named selections currently registered on the map.
