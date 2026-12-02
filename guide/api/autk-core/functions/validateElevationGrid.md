# Function: validateElevationGrid()

> **validateElevationGrid**(`data`, `width`, `height`, `spacing`, `options`): `object`

Defined in: elevation-validation.ts:93

Validates a standalone normalized grid without modifying the caller's data.

## Parameters

### data

`Float32Array`

### width

`number`

### height

`number`

### spacing

`number`

### options

[`ResolvedElevationValidation`](../type-aliases/ResolvedElevationValidation.md)

## Returns

`object`

### stats

> **stats**: [`ElevationValidationStats`](../interfaces/ElevationValidationStats.md)

### values

> **values**: `Float32Array`\<`ArrayBuffer`\>
