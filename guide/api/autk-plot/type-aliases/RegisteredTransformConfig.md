# Type Alias: RegisteredTransformConfig

> **RegisteredTransformConfig** = `object`

Defined in: [api.ts:339](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L339)

Config of a user-defined transform added with `registerTransform`.

The transform receives `options` and the source columns of
`PlotConfig.attributes.axis`, and must return rows of its declared shape with
provenance that honors the contract checked by `checkTransform`.
Use `'@transform'` after the source columns to mark the output slot.

## Properties

### name

> **name**: `string`

Defined in: [api.ts:342](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L342)

Name given to `registerTransform`.

***

### options?

> `optional` **options?**: `Record`\<`string`, `unknown`\>

Defined in: [api.ts:344](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L344)

Options passed to the transform.

***

### preset

> **preset**: `"registered"`

Defined in: [api.ts:340](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L340)
