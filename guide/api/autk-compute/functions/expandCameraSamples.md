# Function: expandCameraSamples()

> **expandCameraSamples**(`origins`, `viewSampling?`): [`CameraSample`](../interfaces/CameraSample.md)[]

Defined in: [viewpoint.ts:93](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L93)

Expands view origins into camera samples around a horizontal ring.

## Parameters

### origins

[`ViewOrigin`](../interfaces/ViewOrigin.md)[]

View origins from [generateViewOrigins](generateViewOrigins.md).

### viewSampling?

[`RenderViewSampling`](../interfaces/RenderViewSampling.md) = `{}`

Sampling controls for direction count, azimuth offset, and pitch.

## Returns

[`CameraSample`](../interfaces/CameraSample.md)[]

Array of camera samples, one per direction per origin.

## Throws

Never throws.

## Example

```ts
const samples = expandCameraSamples(origins, { directions: 4, pitchDeg: 30 });
// samples.length → origins.length * 4
```
