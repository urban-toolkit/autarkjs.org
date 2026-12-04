# Type Alias: DensityTransformConfig

> **DensityTransformConfig** = `object`

Defined in: [api.ts:356](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L356)

Density preset config (kernel density estimate).

Reads a numeric column (`PlotConfig.attributes.axis[0]`), or a group and a
numeric column (`axis[0]`, `axis[1]`) for one curve per group. Every row
spreads over the grid points within one bandwidth of its value with real
weights (fractional coverage), and each curve integrates to 1.
Use `'@transform'` after the columns to mark the output slot.

## Properties

### options?

> `optional` **options?**: `object`

Defined in: [api.ts:358](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L358)

#### bandwidth?

> `optional` **bandwidth?**: `number`

Kernel bandwidth, in units of the numeric column. Defaults to Silverman's rule for the Epanechnikov kernel.

#### points?

> `optional` **points?**: `number`

Grid points per curve. Defaults to `48`.

***

### preset

> **preset**: `"density"`

Defined in: [api.ts:357](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L357)
