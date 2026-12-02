# Type Alias: RegisteredTransformConfig

> **RegisteredTransformConfig** = `object`

Defined in: api.ts:335

Config of a user-defined transform added with `registerTransform`.

The transform receives `options` and the source columns of
`PlotConfig.attributes.axis`, and must return rows of its declared shape with
provenance that honors the contract checked by `checkTransform`.
Use `'@transform'` after the source columns to mark the output slot.

## Properties

### name

> **name**: `string`

Defined in: api.ts:338

Name given to `registerTransform`.

***

### options?

> `optional` **options?**: `Record`\<`string`, `unknown`\>

Defined in: api.ts:340

Options passed to the transform.

***

### preset

> **preset**: `"registered"`

Defined in: api.ts:336
