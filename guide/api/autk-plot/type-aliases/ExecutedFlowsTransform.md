# Type Alias: ExecutedFlowsTransform

> **ExecutedFlowsTransform** = `object`

Defined in: transforms/presets/flows.ts:23

Result produced by `runFlows`.

## Properties

### preset

> **preset**: `"flows"`

Defined in: transforms/presets/flows.ts:25

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/flows.ts:29

Provenance `D0 features → D1 segments → D2 links → D3 nodes`, aligned with `rows`.

***

### rows

> **rows**: [`FlowRow`](FlowRow.md)[]

Defined in: transforms/presets/flows.ts:27

Nodes of every column, then links between consecutive columns.
