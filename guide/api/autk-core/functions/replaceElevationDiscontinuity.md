# Function: replaceElevationDiscontinuity()

> **replaceElevationDiscontinuity**(`value`, `coarse`, `neighbors`, `spacing`, `options`): `number`

Defined in: [elevation-validation.ts:83](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/elevation-validation.ts#L83)

Rejects extreme fine/coarse contradictions only when the coarse neighborhood
independently supports a smooth surface. No absolute altitude cutoff is used.

## Parameters

### value

`number`

### coarse

`number`

### neighbors

readonly `number`[]

### spacing

`number`

### options

[`ResolvedElevationValidation`](../type-aliases/ResolvedElevationValidation.md)

## Returns

`number`
