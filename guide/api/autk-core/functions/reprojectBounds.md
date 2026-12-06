# Function: reprojectBounds()

> **reprojectBounds**(`bounds`, `sourceCrs`, `targetCrs`): \[`number`, `number`, `number`, `number`\]

Defined in: [crs.ts:192](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-core/src/crs.ts#L192)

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
