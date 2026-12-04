# Function: buildCameraMatrices()

> **buildCameraMatrices**(`samples`, `origin`, `fovDeg`, `near`, `far`): `Float32Array`

Defined in: [viewpoint.ts:176](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L176)

Builds view-projection matrices for sampled viewpoints, shifted by origin.

## Parameters

### samples

[`CameraSample`](../interfaces/CameraSample.md)[]

Camera samples from [expandCameraSamples](expandCameraSamples.md).

### origin

\[`number`, `number`\]

Reference origin used to shift sample positions into local coordinates.

### fovDeg

`number`

Horizontal field of view in degrees.

### near

`number`

Near clipping plane distance.

### far

`number`

Far clipping plane distance.

## Returns

`Float32Array`

`Float32Array` of packed 16-element view-projection matrices in sample order.

## Throws

Never throws.

## Example

```ts
const matrices = buildCameraMatrices(samples, [151.2, -33.8], 90, 1, 5000);
// matrices.length → samples.length * 16
```
