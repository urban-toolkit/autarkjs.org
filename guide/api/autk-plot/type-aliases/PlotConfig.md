# Type Alias: PlotConfig

> **PlotConfig** = `object`

Defined in: [api.ts:51](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L51)

Base configuration accepted by every plot.

## Properties

### attributes?

> `optional` **attributes?**: `object`

Defined in: [api.ts:87](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L87)

Feature property names to map to visual channels. With a transform that
computes a value, `'@transform'` marks where that value goes: after the
input columns in `axis`, or in `color` when the plot draws it as a color.
The mark is optional and changes nothing in the drawing.

#### axis?

> `optional` **axis?**: `string`[]

Property names mapped to axes.

#### color?

> `optional` **color?**: `string`

Property name mapped to the color channel.

#### series?

> `optional` **series?**: `string`

Source feature property grouping rows on shared scales. Mutually exclusive with color.

***

### collection

> **collection**: `FeatureCollection`\<`Geometry` \| `null`, `GeoJsonProperties`\>

Defined in: [api.ts:55](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L55)

GeoJSON feature collection used as the plot data source.

***

### div

> **div**: `HTMLElement`

Defined in: [api.ts:53](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L53)

Host HTML element where the plot renders.

***

### events?

> `optional` **events?**: [`PlotEvent`](../enumerations/PlotEvent.md)[]

Defined in: [api.ts:57](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L57)

Interaction events the plot should emit (click, brush, etc).

***

### filter?

> `optional` **filter?**: [`FilterCondition`](FilterCondition.md) \| [`FilterCondition`](FilterCondition.md)[]

Defined in: [api.ts:139](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L139)

Keeps only source features matching every condition, before the
transform runs. Excluded features have no image in the provenance graph.

***

### height?

> `optional` **height?**: `number`

Defined in: [api.ts:73](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L73)

Plot height in pixels. Defaults to `500`.

***

### labels?

> `optional` **labels?**: `object`

Defined in: [api.ts:75](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L75)

Display labels for axes and title.

#### axis?

> `optional` **axis?**: `string`[]

Labels for each axis.

#### title?

> `optional` **title?**: `string`

Plot title.

***

### margins?

> `optional` **margins?**: [`PlotMargins`](PlotMargins.md)

Defined in: [api.ts:59](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L59)

Pixel margins around the plot drawing area.

***

### plot?

> `optional` **plot?**: `string`

Defined in: [api.ts:96](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L96)

Name of a plot registered with `registerPlot`, used with `type: 'registered'`.

***

### preserveBrushOnResize?

> `optional` **preserveBrushOnResize?**: `boolean`

Defined in: [api.ts:71](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L71)

With automatic width, scale existing brush rectangles on resize instead of clearing them.
Does not emit selection events. Use when resizing keeps the data and axis domains unchanged.
Defaults to false.

***

### provenance?

> `optional` **provenance?**: [`PlotProvenanceConfig`](PlotProvenanceConfig.md)

Defined in: [api.ts:134](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L134)

Provenance options.

***

### scales?

> `optional` **scales?**: `object`

Defined in: [api.ts:110](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L110)

Optional display domains. Omitted channels keep the plot's automatic scales.

#### dimensions?

> `optional` **dimensions?**: `Record`\<`string`, \{ `domain`: [`PlotScaleDomain`](PlotScaleDomain.md); \}\>

Axis domains keyed by field name for parallel coordinates.

#### size?

> `optional` **size?**: `object`

Numeric domain for bubble sizes.

##### size.domain

> **domain**: [`NumericPlotDomain`](NumericPlotDomain.md)

#### x?

> `optional` **x?**: `object`

##### x.domain

> **domain**: [`PlotScaleDomain`](PlotScaleDomain.md)

#### y?

> `optional` **y?**: `object`

##### y.domain

> **domain**: [`PlotScaleDomain`](PlotScaleDomain.md)

***

### style?

> `optional` **style?**: `object`

Defined in: [api.ts:119](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L119)

Appearance overrides for this plot.

#### barPadding?

> `optional` **barPadding?**: `number`

Bar chart band padding from 0 to 1; defaults to 0.25.

#### colorMap?

> `optional` **colorMap?**: `ColorMapOptions`

Colormap and optional domain, using the same configuration as `AutkMap.updateColorMap`.

#### columnFormats?

> `optional` **columnFormats?**: `Record`\<`string`, `string`\>

D3 number formats keyed by table column field.

#### radius?

> `optional` **radius?**: `number`

Point radius in pixels for scatterplots, line charts and area charts; defaults to 5. `0` hides the point
marks: brushing and programmatic selection still reach their data, but individual marks are no longer
hit-testable. A negative or nonfinite value keeps the default.

***

### ticks?

> `optional` **ticks?**: `object`

Defined in: [api.ts:100](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L100)

Tick options for Cartesian axes and parallel-coordinate dimensions.

#### dimensions?

> `optional` **dimensions?**: `Record`\<`string`, \{ `format?`: `string`; \}\>

D3 tick formats keyed by field name for parallel coordinates.

#### x?

> `optional` **x?**: [`AxisTickOptions`](AxisTickOptions.md) & `object`

##### Type Declaration

###### label?

> `optional` **label?**: (`key`) => `string`

Custom label for a bar, line, or area chart's raw category or bucket key. Return an empty string to skip the label.

###### Parameters

###### key

`string`

###### Returns

`string`

#### y?

> `optional` **y?**: [`AxisTickOptions`](AxisTickOptions.md)

***

### topK?

> `optional` **topK?**: [`TopKConfig`](TopKConfig.md)

Defined in: [api.ts:145](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L145)

Keeps only the `k` rendered rows with the highest value (`attributes.axis[1]`),
after the transform runs. Supported by the bar, pie, and donut charts and by user plots
whose rows have a label and a value (`attributes.axis[0]` and `[1]`).

***

### transform?

> `optional` **transform?**: [`PlotTransformConfig`](PlotTransformConfig.md)

Defined in: [api.ts:98](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L98)

Optional data transform applied before rendering.

***

### width?

> `optional` **width?**: `number` \| `"auto"`

Defined in: [api.ts:65](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/api.ts#L65)

Plot width in pixels, or `'auto'` to fill the content width of `div` and
redraw when it changes (the selection is kept). Defaults to `800`, which
is also the width of `'auto'` while `div` has no layout.
