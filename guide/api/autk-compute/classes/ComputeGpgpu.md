# Class: ComputeGpgpu

Defined in: [compute-gpgpu.ts:50](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-gpgpu.ts#L50)

GPGPU compute engine for feature-level GeoJSON analysis.

`ComputeGpgpu` converts collection data into GPU inputs, builds a compute
shader around the user body, and writes the results into a copied feature
collection.

## Extends

- [`GpuPipeline`](GpuPipeline.md)

## Constructors

### Constructor

> **new ComputeGpgpu**(): `ComputeGpgpu`

#### Returns

`ComputeGpgpu`

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`constructor`](GpuPipeline.md#constructor)

## Methods

### alignTo()

> `protected` **alignTo**(`value`, `alignment`): `number`

Defined in: [compute-pipeline.ts:161](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L161)

Rounds a value up to the nearest multiple of an alignment.

#### Parameters

##### value

`number`

Value to align.

##### alignment

`number`

Alignment boundary.

#### Returns

`number`

Aligned value.

#### Throws

Never throws.

#### Example

```ts
alignTo(63, 16);  // 64
alignTo(64, 16);  // 64
```

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`alignTo`](GpuPipeline.md#alignto)

***

### createBuffer()

> `protected` **createBuffer**(`device`, `size`, `usage`, `data?`): `GPUBuffer`

Defined in: [compute-pipeline.ts:46](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L46)

Creates a GPU buffer and optionally uploads initial data.

#### Parameters

##### device

`GPUDevice`

GPU device used to create the buffer.

##### size

`number`

Buffer size in bytes.

##### usage

`number`

Buffer usage flags.

##### data?

`ArrayBufferView`\<`ArrayBufferLike`\>

Optional initial contents.

#### Returns

`GPUBuffer`

Created GPU buffer.

#### Throws

If buffer allocation or initial upload fails; an allocated buffer is destroyed if upload throws.

#### Example

```ts
const buf = this.createBuffer(device, 1024, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST);
```

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`createBuffer`](GpuPipeline.md#createbuffer)

***

### createStagingBuffer()

> `protected` **createStagingBuffer**(`device`, `size`): `GPUBuffer`

Defined in: [compute-pipeline.ts:79](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L79)

Creates a staging buffer for GPU-to-CPU readback.

#### Parameters

##### device

`GPUDevice`

GPU device used to create the buffer.

##### size

`number`

Buffer size in bytes.

#### Returns

`GPUBuffer`

Readback buffer configured for `COPY_DST | MAP_READ`.

#### Throws

If the device cannot allocate the staging buffer.

#### Example

```ts
const staging = this.createStagingBuffer(device, 4096);
```

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`createStagingBuffer`](GpuPipeline.md#createstagingbuffer)

***

### getDevice()

> `protected` **getDevice**(): `Promise`\<`GPUDevice`\>

Defined in: [compute-pipeline.ts:30](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L30)

Returns the shared GPU device used by compute pipelines.

#### Returns

`Promise`\<`GPUDevice`\>

Promise resolving to the shared `GPUDevice` instance.

#### Throws

If WebGPU is not supported or no adapter can be obtained.

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`getDevice`](GpuPipeline.md#getdevice)

***

### mapReadBuffer()

> `protected` **mapReadBuffer**\<`T`\>(`staging`, `Ctor`): `Promise`\<`T`\>

Defined in: [compute-pipeline.ts:96](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L96)

Reads a mapped staging buffer into a new typed array and unmaps it.

#### Type Parameters

##### T

`T` *extends* `ArrayBufferView`\<`ArrayBufferLike`\>

#### Parameters

##### staging

`GPUBuffer`

Mapped readback buffer populated by a copy command.

##### Ctor

(`ab`) => `T`

Typed array constructor used for the returned copy.

#### Returns

`Promise`\<`T`\>

Promise resolving to the copied typed array.

#### Throws

If the buffer map operation times out or the device is lost.

#### Example

```ts
const data = await this.mapReadBuffer(stagingBuf, Float32Array);
```

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`mapReadBuffer`](GpuPipeline.md#mapreadbuffer)

***

### run()

> **run**\<`G`\>(`params`): `Promise`\<`FeatureCollection`\<`G`, `GeoJsonProperties`\>\>

Defined in: [compute-gpgpu.ts:68](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-gpgpu.ts#L68)

Executes a WGSL compute shader over a feature collection.

#### Type Parameters

##### G

`G` *extends* `Geometry` \| `null`

#### Parameters

##### params

[`GpgpuPipelineParams`](../interfaces/GpgpuPipelineParams.md)\<`G`\>

Compute parameters.

#### Returns

`Promise`\<`FeatureCollection`\<`G`, `GeoJsonProperties`\>\>

Promise resolving to a copied collection with results in `feature.properties.compute`.

#### Throws

If neither `resultField` nor `outputColumns` is provided.

#### Throws

If WGSL identifiers are invalid or collide with reserved words.

#### Throws

If the GPU rejects the pass with a validation, out-of-memory or internal error; the message includes the GPU's message.

#### Example

```ts
const gpgpu = new ComputeGpgpu();
const result = await gpgpu.run({
  collection: fc,
  variableMapping: { area: 'properties.area' },
  wgslBody: 'return area * 2.0;',
  resultField: 'doubledArea',
});
```

***

### runCompute()

> `protected` **runCompute**(`config`): `Promise`\<\{\[`outputName`: `string`\]: `TypedArray`; \}\>

Defined in: [compute-gpgpu.ts:131](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-gpgpu.ts#L131)

Runs a prepared compute configuration and reads back typed output buffers.

#### Parameters

##### config

`ComputeConfig`

Compute configuration.

#### Returns

`Promise`\<\{\[`outputName`: `string`\]: `TypedArray`; \}\>

Output names mapped to readback typed arrays.

#### Throws

If device creation fails or the storage binding limit is exceeded.

#### Throws

If the GPU reports a validation (including shader compilation), out-of-memory or internal error for the pass; the message includes the GPU's message.

#### Example

```ts
const result = await pipeline.runCompute({
  shader: wgslCode,
  dispatchSize: [64, 1, 1],
  inputs: { data: { type: 'storage', data: new Float32Array(100), binding: 0 } },
  outputs: { out0: { size: 400, binding: 1, arrayType: Float32Array } },
});
@protected
```

***

### submitInErrorScopes()

> `protected` **submitInErrorScopes**\<`T`\>(`device`, `label`, `work`): `Promise`\<`T`\>

Defined in: [compute-pipeline.ts:123](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-pipeline.ts#L123)

Runs synchronous GPU work inside validation, out-of-memory and internal error scopes.

WebGPU does not throw for an invalid shader, binding or allocation: it reports the
error on the device and the submitted pass does nothing, so its output reads back
as zeros. The scopes are pushed and popped within this one synchronous stretch, so
work that other callers submit to the shared device cannot land in them.

#### Type Parameters

##### T

`T`

#### Parameters

##### device

`GPUDevice`

GPU device that receives the work.

##### label

`string`

Prefix for the rejection message.

##### work

() => `T`

Synchronous function that creates resources and encodes and submits commands.

#### Returns

`Promise`\<`T`\>

Promise resolving to the value returned by `work` once no scope caught an error.

#### Throws

If a scope caught a GPU error; the message names the error type and includes the GPU's message.

#### Throws

If `work` throws; the scopes are popped and their results awaited first.

#### Example

```ts
await this.submitInErrorScopes(device, 'ComputeGpgpu', () => device.queue.submit([encoder.finish()]));
```

#### Inherited from

[`GpuPipeline`](GpuPipeline.md).[`submitInErrorScopes`](GpuPipeline.md#submitinerrorscopes)
