# Function: validateElevationGrid()

> **validateElevationGrid**(`data`, `width`, `height`, `spacing`, `options`): `object`

Defined in: [elevation-validation.ts:93](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/elevation-validation.ts#L93)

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
