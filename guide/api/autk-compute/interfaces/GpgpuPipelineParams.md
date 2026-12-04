# Interface: GpgpuPipelineParams\<G\>

Defined in: [api.ts:138](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L138)

Parameters for the GPGPU pipeline.

## Type Parameters

### G

`G` *extends* `Geometry` \| `null` = `Geometry`

## Properties

### attributeArrays?

> `optional` **attributeArrays?**: `Record`\<`string`, `number`\>

Defined in: [api.ts:146](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L146)

Per-feature fixed-length arrays keyed by WGSL variable name; lengths must be nonnegative integers.

***

### attributeMatrices?

> `optional` **attributeMatrices?**: `Record`\<`string`, \{ `cols`: `number`; `rows`: `number` \| `"auto"`; \}\>

Defined in: [api.ts:149](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L149)

Per-feature matrices; dimensions must be positive integers, or rows: 'auto' (empty matrices report zero rows).

***

### collection

> **collection**: `FeatureCollection`\<`G`\>

Defined in: [api.ts:140](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L140)

GeoJSON FeatureCollection to process.

***

### outputColumns?

> `optional` **outputColumns?**: `string`[]

Defined in: [api.ts:167](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L167)

Output column names for array or vector results.

***

### resultField?

> `optional` **resultField?**: `string`

Defined in: [api.ts:164](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L164)

Name of the single output field written when the shader returns one value.

***

### uniformArrays?

> `optional` **uniformArrays?**: `Record`\<`string`, `number`[]\>

Defined in: [api.ts:155](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L155)

Global read-only arrays backed by storage buffers; WGSL accesses name[index] and name_length (u32).

***

### uniformMatrices?

> `optional` **uniformMatrices?**: `Record`\<`string`, \{ `cols`: `number`; `data`: `number`[][]; \}\>

Defined in: [api.ts:158](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L158)

Global read-only, row-major storage matrices; WGSL accesses name[row * name_cols + col], name_rows/name_cols (u32).

***

### uniforms?

> `optional` **uniforms?**: `Record`\<`string`, `number`\>

Defined in: [api.ts:152](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L152)

Global scalar constants shared across the dispatch, backed by uniform buffers.

***

### variableMapping

> **variableMapping**: `Record`\<`string`, `string`\>

Defined in: [api.ts:143](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L143)

Maps WGSL names to feature paths. Use `geometry` to bind GeoJSON positions and topology automatically.

***

### wgslBody

> **wgslBody**: `string`

Defined in: [api.ts:161](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/api.ts#L161)

WGSL function body inserted into the generated `compute_value` function.
