# Type Alias: ResolvePlotDomain

> **ResolvePlotDomain** = \{(`channel`, `kind`, `field?`): [`NumericPlotDomain`](NumericPlotDomain.md) \| `undefined`; (`channel`, `kind`, `field?`): readonly `string`[] \| `undefined`; (`channel`, `kind`, `field?`): [`PlotScaleDomain`](PlotScaleDomain.md) \| `undefined`; \}

Defined in: [plots/registered.ts:47](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/plots/registered.ts#L47)

## Call Signature

> (`channel`, `kind`, `field?`): [`NumericPlotDomain`](NumericPlotDomain.md) \| `undefined`

### Parameters

#### channel

[`ScaleChannel`](ScaleChannel.md)

#### kind

`"numeric"`

#### field?

`string`

### Returns

[`NumericPlotDomain`](NumericPlotDomain.md) \| `undefined`

## Call Signature

> (`channel`, `kind`, `field?`): readonly `string`[] \| `undefined`

### Parameters

#### channel

[`ScaleChannel`](ScaleChannel.md)

#### kind

`"categorical"`

#### field?

`string`

### Returns

readonly `string`[] \| `undefined`

## Call Signature

> (`channel`, `kind`, `field?`): [`PlotScaleDomain`](PlotScaleDomain.md) \| `undefined`

### Parameters

#### channel

[`ScaleChannel`](ScaleChannel.md)

#### kind

`"either"`

#### field?

`string`

### Returns

[`PlotScaleDomain`](PlotScaleDomain.md) \| `undefined`
