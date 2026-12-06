# Type Alias: PlotEventData

> **PlotEventData** = `SelectionData` & `object`

Defined in: [types-events.ts:39](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/types-events.ts#L39)

Payload emitted by all plot interaction events.

Extends the shared `SelectionData` shape from `autk-core`, so consumers that
only read `selection` (e.g. `AutkMap`) keep working.

## Type Declaration

### extent?

> `optional` **extent?**: [`BrushExtent`](BrushExtent.md) \| `null`

Present on brush events; `null` means the emitting brush was cleared.

### shares?

> `optional` **shares?**: [`SelectionShares`](SelectionShares.md)

Selected series and/or coverage of each selected feature, keyed by source
feature index. A receiving plot can restrict matches to selected series
and draw partial marks when coverage is available.
