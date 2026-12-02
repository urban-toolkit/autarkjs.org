# Type Alias: ExecutedRegisteredTransform

> **ExecutedRegisteredTransform** = [`TransformOutput`](TransformOutput.md) & `object`

Defined in: transforms/registry.ts:111

Result of running a user transform (`preset: 'registered'`), tagged with its name and shape.

## Type Declaration

### name

> **name**: `string`

Registered name.

### preset

> **preset**: `"registered"`

Preset discriminator.

### shape

> **shape**: [`RowShape`](RowShape.md)

Family of the output rows.
