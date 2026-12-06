# Function: replaceElevationDiscontinuity()

> **replaceElevationDiscontinuity**(`value`, `coarse`, `neighbors`, `spacing`, `options`): `number`

Defined in: [elevation-validation.ts:83](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/elevation-validation.ts#L83)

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
