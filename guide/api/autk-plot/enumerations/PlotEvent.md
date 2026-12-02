# Enumeration: PlotEvent

Defined in: types-events.ts:12

Interaction events emitted by plot instances.

Each event carries a payload with `selection`, where values are source
feature ids represented by currently selected marks.

## Enumeration Members

### BRUSH

> **BRUSH**: `"brush"`

Defined in: types-events.ts:22

Emitted after 2D rectangular brush interactions.

***

### BRUSH\_X

> **BRUSH\_X**: `"brushX"`

Defined in: types-events.ts:30

Emitted after horizontal brush interactions.

***

### BRUSH\_Y

> **BRUSH\_Y**: `"brushY"`

Defined in: types-events.ts:26

Emitted after vertical brush interactions.

***

### CLICK

> **CLICK**: `"click"`

Defined in: types-events.ts:16

Emitted after click-based selection updates.

***

### HOVER

> **HOVER**: `"hover"`

Defined in: types-events.ts:18

Emitted when the mouse enters or leaves a mark.
