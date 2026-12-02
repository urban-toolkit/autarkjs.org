# Type Alias: ExecutedHierarchyTransform

> **ExecutedHierarchyTransform** = `object`

Defined in: transforms/presets/hierarchy.ts:23

Result produced by `runHierarchy`.

## Properties

### depth

> **depth**: `number`

Defined in: transforms/presets/hierarchy.ts:29

Number of levels.

***

### preset

> **preset**: `"hierarchy"`

Defined in: transforms/presets/hierarchy.ts:25

Preset discriminator identifying the executed transform.

***

### provenance

> **provenance**: [`TransformProvenance`](TransformProvenance.md)

Defined in: transforms/presets/hierarchy.ts:31

Provenance `D0 features → D1 leaves → … → Dn top level`, aligned with `rows`.

***

### rows

> **rows**: [`HierarchyNodeRow`](HierarchyNodeRow.md)[]

Defined in: transforms/presets/hierarchy.ts:27

Nodes of every level, top level first.
