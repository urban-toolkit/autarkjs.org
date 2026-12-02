# Type Alias: PlotProvenanceConfig

> **PlotProvenanceConfig** = `object`

Defined in: api.ts:178

Provenance options accepted by every plot.

## Properties

### highlight?

> `optional` **highlight?**: `"boolean"`

Defined in: api.ts:192

How the marks show a selection from another view. By default each plot
shows the part of each mark that the selection produces (a subset render
through its own encoding, or a custom highlight); `'boolean'` highlights
the whole marks instead. Any other value is refused: a plot chooses its
other highlight modes in its definition (`PlotDefinition.highlight`).

***

### path?

> `optional` **path?**: `boolean` \| `"open"`

Defined in: api.ts:184

Shows a compact provenance path widget under the plot, with the stages
`D0 … M` reached by the current selection. `'open'` starts with the path
expanded. Defaults to `false`, so the plot keeps the height its host gives it.
