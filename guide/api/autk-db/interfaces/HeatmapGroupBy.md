# Interface: HeatmapGroupBy

Defined in: autk-db/src/use-cases/build-heatmap/interfaces.ts:9

Shared heatmap group-by item, aligned with `spatialQuery` except that `collect` is not supported.

## Properties

### aggregateFn

> **aggregateFn**: [`HeatmapAggregateFunction`](../type-aliases/HeatmapAggregateFunction.md)

Defined in: autk-db/src/use-cases/build-heatmap/interfaces.ts:13

Required aggregation function for the cell's value.

***

### column

> **column**: `string`

Defined in: autk-db/src/use-cases/build-heatmap/interfaces.ts:11

Column name to aggregate. Use `'*'` for row-level aggregations like `count`.

***

### normalize?

> `optional` **normalize?**: `boolean`

Defined in: autk-db/src/use-cases/build-heatmap/interfaces.ts:15

When `true`, normalizes the aggregated value between 0 and 1.
