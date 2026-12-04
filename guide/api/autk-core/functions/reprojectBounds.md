# Function: reprojectBounds()

> **reprojectBounds**(`bounds`, `sourceCrs`, `targetCrs`): \[`number`, `number`, `number`, `number`\]

Defined in: [crs.ts:189](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/crs.ts#L189)

Samples a rectangle's footprint for nonlinear CRS conversions; results are approximate, not densified geometry.

## Parameters

### bounds

readonly \[`number`, `number`, `number`, `number`\]

### sourceCrs

`string`

### targetCrs

`string`

## Returns

\[`number`, `number`, `number`, `number`\]
