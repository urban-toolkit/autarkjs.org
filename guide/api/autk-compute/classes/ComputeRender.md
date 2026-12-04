# Class: ComputeRender

Defined in: [compute-render.ts:69](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-render.ts#L69)

Computes render-derived metrics for a feature collection.

`ComputeRender` coordinates triangulation, GPU upload, batched render and
count passes, and CPU-side reduction of the sampled results. The class
caches device-scoped pipelines and enforces the supported limits for class
and object aggregation.

## Extends

- [`GpuPipeline`](GpuPipeline.md)

## Constructors

### Constructor

> **new ComputeRender**(): `ComputeRender`

#### Returns

`ComputeRender`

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

> **run**(`params`): `Promise`\<`FeatureCollection`\<`Geometry`, `GeoJsonProperties`\>\>

Defined in: [compute-render.ts:90](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/compute-render.ts#L90)

Samples viewpoints, renders layers via GPU, and aggregates visibility metrics.

#### Parameters

##### params

[`RenderPipelineParams`](../interfaces/RenderPipelineParams.md)

Render pipeline parameters.

#### Returns

`Promise`\<`FeatureCollection`\<`Geometry`, `GeoJsonProperties`\>\>

A copied collection with per-feature render metrics at `feature.properties.compute.render`.

#### Throws

If no layers are provided, `coordinateOrigin` is invalid, `tileSize` is not a positive integer multiple of 8, or layer/object limits are exceeded.

#### Throws

If the GPU rejects setup or a render/count pass; the message includes the GPU error type and message.

#### Example

```ts
const render = new ComputeRender();
const result = await render.run({
  layers: [{ id: 'buildings', collection: fc, type: 'buildings' }],
  viewpoints: { collection: vpFC, strategy: { type: 'centroid' } },
  aggregation: { type: 'classes' },
});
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
