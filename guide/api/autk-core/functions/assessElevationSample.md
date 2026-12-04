# Function: assessElevationSample()

> **assessElevationSample**(`value`, `ring`, `spacing`, `options`): [`ElevationAssessment`](../interfaces/ElevationAssessment.md) \| `undefined`

Defined in: [elevation-validation.ts:49](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/elevation-validation.ts#L49)

Assesses a sample against the 16 positions on a radius-two square ring,
ordered by row then column. Opposite supported positions preserve coherent
cliffs, ridges, and valleys. Missing neighbors defer the decision.

## Parameters

### value

`number`

### ring

readonly `number`[]

### spacing

`number`

### options

[`ResolvedElevationValidation`](../type-aliases/ResolvedElevationValidation.md)

## Returns

[`ElevationAssessment`](../interfaces/ElevationAssessment.md) \| `undefined`
