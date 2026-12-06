# Function: expandCameraSamples()

> **expandCameraSamples**(`origins`, `viewSampling?`): [`CameraSample`](../interfaces/CameraSample.md)[]

Defined in: [viewpoint.ts:93](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-compute/src/viewpoint.ts#L93)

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
