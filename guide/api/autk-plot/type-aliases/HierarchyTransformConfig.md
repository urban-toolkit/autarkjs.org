# Type Alias: HierarchyTransformConfig

> **HierarchyTransformConfig** = `object`

Defined in: [api.ts:374](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L374)

Hierarchy preset config.

Groups rows by the categorical columns in `PlotConfig.attributes.axis`, from
the top level (`axis[0]`) down: e.g. group → category. Every level is a
partition of the level below, so features, leaves, and parents relate `N:1`
along the whole chain. Use `'@transform'` after the levels to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:376](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L376)

#### reducer?

> `optional` **reducer?**: [`TransformReducer`](TransformReducer.md)

Reducer applied within each node. Defaults to `'count'`.

#### value?

> `optional` **value?**: `string`

Feature property to aggregate for non-count reducers. Required when `reducer` is not `'count'`.

***

### preset

> **preset**: `"hierarchy"`

Defined in: [api.ts:375](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L375)
