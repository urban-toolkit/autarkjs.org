# Abstract Class: PlotBaseInteractive

Defined in: [plot-base-interactive.ts:59](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L59)

Interactive plot base class.

Extends `PlotBaseData` with selection state, click/brush wiring, and mark
highlighting behavior shared by interactive plots.

## Extends

- [`PlotBaseData`](PlotBaseData.md)

## Constructors

### Constructor

> **new PlotBaseInteractive**(`config`): `PlotBaseInteractive`

Defined in: [plot-base-interactive.ts:116](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L116)

Initializes interactive plot state on top of the shared data lifecycle.

#### Parameters

##### config

[`PlotConfig`](../type-aliases/PlotConfig.md)

Plot configuration including optional interaction events.

#### Returns

`PlotBaseInteractive`

#### Throws

If configured bindings are missing or invalid (delegated to `PlotBaseData`).

#### Overrides

[`PlotBaseData`](PlotBaseData.md).[`constructor`](PlotBaseData.md#constructor)

## Properties

### \_autoWidth

> `protected` **\_autoWidth**: `boolean` = `false`

Defined in: [plot-base-data.ts:91](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L91)

Whether the width follows the host element (`width: 'auto'`).

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_autoWidth`](PlotBaseData.md#_autowidth)

***

### \_axisLabels

> `protected` **\_axisLabels**: `string`[]

Defined in: [plot-base-data.ts:78](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L78)

User-facing axis labels.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_axisLabels`](PlotBaseData.md#_axislabels)

***

### \_colorProperty

> `protected` **\_colorProperty**: `"fill"` \| `"stroke"` = `'fill'`

Defined in: [plot-base-interactive.ts:63](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L63)

CSS property used when applying colors to marks.

***

### \_colorScale

> `protected` **\_colorScale**: `CustomColorPalette` \| `ColorMapInterpolator` = `ColorMapInterpolator.SEQ_REDS`

Defined in: [plot-base-data.ts:121](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L121)

Scale selected for the current rendered color domain.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_colorScale`](PlotBaseData.md#_colorscale)

***

### \_data

> `protected` **\_data**: (`object` & `object`)[]

Defined in: [plot-base-data.ts:71](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L71)

Normalized render rows bound to marks.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_data`](PlotBaseData.md#_data)

***

### \_defaultNumericInterpolator

> `protected` **\_defaultNumericInterpolator**: `ColorMapInterpolator` = `ColorMapInterpolator.SEQ_REDS`

Defined in: [plot-base-data.ts:117](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L117)

Default interpolator for numeric color encoding when the caller does not supply a scale.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_defaultNumericInterpolator`](PlotBaseData.md#_defaultnumericinterpolator)

***

### \_div

> `protected` **\_div**: `HTMLElement`

Defined in: [plot-base-data.ts:66](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L66)

Host element where the plot is rendered.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_div`](PlotBaseData.md#_div)

***

### \_enabledEvents

> `protected` **\_enabledEvents**: [`PlotEvent`](../enumerations/PlotEvent.md)[] = `[]`

Defined in: [plot-base-interactive.ts:61](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L61)

Interaction events explicitly enabled for the plot instance.

***

### \_filter

> `protected` **\_filter**: [`FilterCondition`](../type-aliases/FilterCondition.md)[] = `[]`

Defined in: [plot-base-data.ts:110](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L110)

Conditions every source feature must pass before the transform, if any.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_filter`](PlotBaseData.md#_filter)

***

### \_height

> `protected` **\_height**: `number` = `500`

Defined in: [plot-base-data.ts:93](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L93)

Outer plot height in pixels.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_height`](PlotBaseData.md#_height)

***

### \_hoverFeatureIds

> `protected` **\_hoverFeatureIds**: `Set`\<`number`\>

Defined in: [plot-base-interactive.ts:83](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L83)

Source feature ids hovered from another view.

***

### \_margins

> `protected` **\_margins**: [`PlotMargins`](../type-aliases/PlotMargins.md)

Defined in: [plot-base-data.ts:95](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L95)

Plot margins in pixels.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_margins`](PlotBaseData.md#_margins)

***

### \_MODE

> `protected` **\_MODE**: `"and"` \| `"or"` = `'and'`

Defined in: [plot-base-interactive.ts:108](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L108)

Brush combine mode for multi-brush interactions.

`and` requires all active brushes to contain a mark; `or` allows any
brush to include it.

***

### \_provenance

> `protected` **\_provenance**: [`ProvenanceModel`](ProvenanceModel.md)

Defined in: [plot-base-data.ts:104](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L104)

Provenance graph of the current draw cycle, from source features to rendered rows.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_provenance`](PlotBaseData.md#_provenance)

***

### \_resolvedDomain

> `protected` **\_resolvedDomain**: `ResolvedDomain` \| `undefined` = `undefined`

Defined in: [plot-base-data.ts:98](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L98)

Resolved color domain, computed from data after each transform.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_resolvedDomain`](PlotBaseData.md#_resolveddomain)

***

### \_rowIds

> `protected` **\_rowIds**: `WeakMap`\<`object`, `string`\>

Defined in: [plot-base-data.ts:106](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L106)

Provenance id of each rendered row object in `_data`.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_rowIds`](PlotBaseData.md#_rowids)

***

### \_selectionOrigin

> `protected` **\_selectionOrigin**: `"local"` \| `"external"` \| `null` = `null`

Defined in: [plot-base-interactive.ts:70](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L70)

Tracks whether the current selection came from local or external input.

***

### \_seriesByRowId?

> `protected` `optional` **\_seriesByRowId?**: `ReadonlyMap`\<`string`, `string`\>

Defined in: [plot-base-interactive.ts:87](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L87)

Series identity of each grouped rendered row, independent of its palette color.

***

### \_sourceFeatures

> `protected` **\_sourceFeatures**: `Feature`\<`Geometry` \| `null`, `GeoJsonProperties`\>[]

Defined in: [plot-base-data.ts:69](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L69)

Original source features from the input collection, indexed by source feature id.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_sourceFeatures`](PlotBaseData.md#_sourcefeatures)

***

### \_style

> `protected` **\_style**: \{ `barPadding?`: `number`; `colorMap?`: `ColorMapOptions`; `columnFormats?`: `Record`\<`string`, `string`\>; `radius?`: `number`; \} \| `undefined`

Defined in: [plot-base-data.ts:119](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L119)

Appearance overrides from the plot configuration.

#### Union Members

##### Type Literal

\{ `barPadding?`: `number`; `colorMap?`: `ColorMapOptions`; `columnFormats?`: `Record`\<`string`, `string`\>; `radius?`: `number`; \}

##### barPadding?

> `optional` **barPadding?**: `number`

Bar chart band padding from 0 to 1; defaults to 0.25.

##### colorMap?

> `optional` **colorMap?**: `ColorMapOptions`

Colormap and optional domain, using the same configuration as `AutkMap.updateColorMap`.

##### columnFormats?

> `optional` **columnFormats?**: `Record`\<`string`, `string`\>

D3 number formats keyed by table column field.

##### radius?

> `optional` **radius?**: `number`

Point radius in pixels for scatterplots, line charts and area charts; defaults to 5. `0` hides the point
marks: brushing and programmatic selection still reach their data, but individual marks are no longer
hit-testable. A negative or nonfinite value keeps the default.

***

`undefined`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_style`](PlotBaseData.md#_style)

***

### \_title

> `protected` **\_title**: `string`

Defined in: [plot-base-data.ts:86](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L86)

Plot title text.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_title`](PlotBaseData.md#_title)

***

### \_topK

> `protected` **\_topK**: [`TopKConfig`](../type-aliases/TopKConfig.md) \| `undefined` = `undefined`

Defined in: [plot-base-data.ts:114](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L114)

Top-k cut applied to rendered rows after the transform, if any.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_topK`](PlotBaseData.md#_topk)

***

### \_transformAttributes

> `protected` **\_transformAttributes**: `string`[] \| `undefined` = `undefined`

Defined in: [plot-base-data.ts:76](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L76)

Dot-path attributes used to read values from transformed rows, when applicable.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_transformAttributes`](PlotBaseData.md#_transformattributes)

***

### \_transformColorAttribute

> `protected` **\_transformColorAttribute**: `string` \| `null` \| `undefined` = `undefined`

Defined in: [plot-base-data.ts:83](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L83)

Dot-path attribute used for color encoding on transformed rows, when applicable.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_transformColorAttribute`](PlotBaseData.md#_transformcolorattribute)

***

### \_transformConfig?

> `protected` `optional` **\_transformConfig?**: [`PlotTransformConfig`](../type-aliases/PlotTransformConfig.md)

Defined in: [plot-base-data.ts:101](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L101)

Transform configuration, if any.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_transformConfig`](PlotBaseData.md#_transformconfig)

***

### \_width

> `protected` **\_width**: `number` = `DEFAULT_WIDTH`

Defined in: [plot-base-data.ts:89](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L89)

Outer plot width in pixels.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`_width`](PlotBaseData.md#_width)

## Accessors

### aggregatesRows

#### Get Signature

> **get** `protected` **aggregatesRows**(): `boolean`

Defined in: [plot-base-interactive.ts:424](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L424)

Whether rendered rows aggregate features (`aggregated` projection) rather than being one per feature.

##### Returns

`boolean`

***

### events

#### Get Signature

> **get** **events**(): `EventEmitter`\<[`PlotEventRecord`](../type-aliases/PlotEventRecord.md)\>

Defined in: [plot-base-interactive.ts:227](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L227)

Returns the typed event emitter used by this plot instance.

##### Returns

`EventEmitter`\<[`PlotEventRecord`](../type-aliases/PlotEventRecord.md)\>

***

### highlightColor

#### Get Signature

> **get** `protected` **highlightColor**(): `string`

Defined in: [plot-base-interactive.ts:440](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L440)

Highlight color of the plot: the provenance color for plots with the
segregated view, the plain highlight color for plots without it.

##### Returns

`string`

***

### provenance

#### Get Signature

> **get** **provenance**(): [`ProvenanceModel`](ProvenanceModel.md)

Defined in: [plot-base-data.ts:256](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L256)

Provenance graph of the current draw cycle.

Stages run from `D0` (source features) through the transform stages to
`M` (rendered marks) once the plot has drawn.

##### Returns

[`ProvenanceModel`](ProvenanceModel.md)

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`provenance`](PlotBaseData.md#provenance)

***

### renderAxisAttributes

#### Get Signature

> **get** `protected` **renderAxisAttributes**(): `string`[]

Defined in: [plot-base-data.ts:496](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L496)

Returns the active axis bindings for rendered rows.

##### Returns

`string`[]

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`renderAxisAttributes`](PlotBaseData.md#renderaxisattributes)

***

### renderColorAttribute

#### Get Signature

> **get** `protected` **renderColorAttribute**(): `string` \| `undefined`

Defined in: [plot-base-data.ts:503](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L503)

Returns the active color binding for rendered rows.

##### Returns

`string` \| `undefined`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`renderColorAttribute`](PlotBaseData.md#rendercolorattribute)

***

### segregatedActive

#### Get Signature

> **get** `protected` **segregatedActive**(): `boolean`

Defined in: [plot-base-interactive.ts:453](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L453)

Whether marks currently show only their selected part (segregated view).

Requires the view to be enabled and supported by the plot, and a
selection that came from another view: aggregated rows split by the
selected features (direct direction), or one-to-one rows split by the
feature shares sent along with the selection (inverse direction). A local
selection picks whole marks, so it keeps the whole-mark highlight.

##### Returns

`boolean`

***

### segregatedEnabled

#### Get Signature

> **get** `protected` **segregatedEnabled**(): `boolean`

Defined in: [plot-base-interactive.ts:432](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L432)

Whether the plot draws the segregated view, regardless of the current
selection. Plots may use it to lay out scales that fit partial marks.

##### Returns

`boolean`

***

### selection

#### Get Signature

> **get** **selection**(): `number`[]

Defined in: [plot-base-interactive.ts:220](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L220)

Returns the active selection as source feature ids.

##### Returns

`number`[]

***

### selectionPath

#### Get Signature

> **get** **selectionPath**(): \{ `direction`: `"direct"` \| `"inverse"`; `path`: [`ProvenancePath`](../type-aliases/ProvenancePath.md); \} \| `null`

Defined in: [plot-base-interactive.ts:357](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L357)

Provenance path of the current selection.

A local selection starts at the selected marks and goes back to the
source features (inverse query). A selection from another view starts at
the selected features and goes forward to the marks (direct query).

##### Returns

\{ `direction`: `"direct"` \| `"inverse"`; `path`: [`ProvenancePath`](../type-aliases/ProvenancePath.md); \} \| `null`

Query direction and reached stages, or `null` without a selection.

## Methods

### afterDataRefresh()

> `protected` **afterDataRefresh**(): `void`

Defined in: [plot-base-interactive.ts:322](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L322)

Rehydrates local aggregated mark selection after `_data` is rebuilt.

#### Returns

`void`

#### Overrides

[`PlotBaseData`](PlotBaseData.md).[`afterDataRefresh`](PlotBaseData.md#afterdatarefresh)

***

### afterRender()

> `protected` **afterRender**(): `void`

Defined in: [plot-base-interactive.ts:330](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L330)

Registers the rendered `.autkMark` nodes as provenance stage `M` and
redraws segregated marks for the new geometry.

#### Returns

`void`

#### Overrides

[`PlotBaseData`](PlotBaseData.md).[`afterRender`](PlotBaseData.md#afterrender)

***

### applyMarkStyles()

> `protected` **applyMarkStyles**(`svgs`): `void`

Defined in: [plot-base-interactive.ts:1044](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1044)

Applies interaction-aware styling to rendered marks.

#### Parameters

##### svgs

`Selection`\<`BaseType`, `unknown`, `HTMLElement`, `unknown`\>

Selection containing rendered mark nodes.

#### Returns

`void`

***

### brushEvent()

> `protected` **brushEvent**(): `void`

Defined in: [plot-base-interactive.ts:890](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L890)

Enables 2D rectangular brushing interactions.

#### Returns

`void`

***

### brushExtent()

> `protected` **brushExtent**(`pixels`, `dimension?`): [`BrushExtent`](../type-aliases/BrushExtent.md)

Defined in: [plot-base-interactive.ts:883](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L883)

Adds axis data bounds to brush-local SVG bounds when the renderer knows the scales.

#### Parameters

##### pixels

`Partial`\<`Record`\<`"x"` \| `"y"`, \[`number`, `number`\]\>\>

##### dimension?

`string`

#### Returns

[`BrushExtent`](../type-aliases/BrushExtent.md)

***

### brushXEvent()

> `protected` **brushXEvent**(): `void`

Defined in: [plot-base-interactive.ts:925](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L925)

Enables horizontal brushing interactions.

#### Returns

`void`

***

### brushYEvent()

> `protected` **brushYEvent**(): `void`

Defined in: [plot-base-interactive.ts:968](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L968)

Enables vertical brushing interactions.

#### Returns

`void`

***

### clickEvent()

> `protected` **clickEvent**(): `void`

Defined in: [plot-base-interactive.ts:719](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L719)

Enables click-based selection for `.autkMark` nodes and clear overlays.

#### Returns

`void`

***

### computeColorDomain()

> `protected` **computeColorDomain**(): `void`

Defined in: [plot-base-data.ts:527](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L527)

Computes and caches the active color domain from rendered rows.

#### Returns

`void`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`computeColorDomain`](PlotBaseData.md#computecolordomain)

***

### configureSignalListeners()

> **configureSignalListeners**(): `void`

Defined in: [plot-base-interactive.ts:604](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L604)

Attaches interaction handlers requested by the plot configuration.

#### Returns

`void`

#### Throws

Never throws.

***

### configureTouchInteractionStyles()

> `protected` **configureTouchInteractionStyles**(): `void`

Defined in: [plot-base-interactive.ts:625](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L625)

Prevents browser touch gestures from stealing plot interactions.

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [plot-base-interactive.ts:132](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L132)

Stops following the host size, detaches host listeners, and removes the plot from its host.

#### Returns

`void`

#### Throws

Never throws.

***

### draw()

> **draw**(): `void`

Defined in: [plot-base-interactive.ts:1025](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1025)

Refreshes rendered marks to reflect the current selection state.

#### Returns

`void`

#### Overrides

[`PlotBaseData`](PlotBaseData.md).[`draw`](PlotBaseData.md#draw)

***

### executeTransform()

> `protected` **executeTransform**(`rows`, `config`, `columns`): [`ExecutedPlotTransform`](../type-aliases/ExecutedPlotTransform.md)

Defined in: [plot-base-data.ts:385](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L385)

Executes a transform on the filtered source rows.

#### Parameters

##### rows

(`object` & `object`)[]

##### config

[`PlotTransformConfig`](../type-aliases/PlotTransformConfig.md)

##### columns

`string`[]

#### Returns

[`ExecutedPlotTransform`](../type-aliases/ExecutedPlotTransform.md)

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`executeTransform`](PlotBaseData.md#executetransform)

***

### externalFeaturesOf()

> `protected` **externalFeaturesOf**(`row`): `ReadonlySet`\<`number`\>

Defined in: [plot-base-interactive.ts:460](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L460)

Feature IDs eligible for an external highlight of this row's series.

#### Parameters

##### row

`unknown`

#### Returns

`ReadonlySet`\<`number`\>

***

### getMarkColor()

> `protected` **getMarkColor**(`d`): `string`

Defined in: [plot-base-interactive.ts:640](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L640)

Resolves the color for a rendered mark datum.

Selection highlight takes precedence over data-driven color encoding.

#### Parameters

##### d

`unknown`

Bound datum for the mark.

#### Returns

`string`

CSS color string for the mark.

***

### hostWidth()

> `protected` **hostWidth**(): `number`

Defined in: [plot-base-data.ts:243](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L243)

Content width of the host element (without its padding), or the default
width while it has no layout.

#### Returns

`number`

Width in pixels, at least `MIN_AUTO_WIDTH`.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`hostWidth`](PlotBaseData.md#hostwidth)

***

### hoverParts()

> `protected` **hoverParts**(): [`SegregatedPart`](../type-aliases/SegregatedPart.md)[]

Defined in: [plot-base-interactive.ts:551](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L551)

Parts of the marks produced by the hovered features, for an aggregated plot.

#### Returns

[`SegregatedPart`](../type-aliases/SegregatedPart.md)[]

***

### isMarkHighlighted()

> `protected` **isMarkHighlighted**(`d`): `boolean`

Defined in: [plot-base-interactive.ts:688](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L688)

Returns whether a rendered mark should be highlighted.

#### Parameters

##### d

`unknown`

Bound datum for the mark.

#### Returns

`boolean`

`true` when the mark belongs to the active selection.

***

### markIntersectsRect()

> `protected` **markIntersectsRect**(`node`, `x0`, `y0`, `x1`, `y1`): `boolean`

Defined in: [plot-base-interactive.ts:1094](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1094)

Tests whether a rendered mark intersects the supplied brush rectangle.

#### Parameters

##### node

`SVGGeometryElement`

SVG geometry node representing the mark.

##### x0

`number`

First rectangle x coordinate.

##### y0

`number`

First rectangle y coordinate.

##### x1

`number`

Second rectangle x coordinate.

##### y1

`number`

Second rectangle y coordinate.

#### Returns

`boolean`

`true` when the mark intersects the rectangle.

***

### nodeIntersectsRect()

> `protected` **nodeIntersectsRect**(`node`, `x0`, `y0`, `x1`, `y1`): `boolean`

Defined in: [plot-base-interactive.ts:1112](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1112)

Tests a generic SVG geometry node against a brush rectangle.

#### Parameters

##### node

`SVGGeometryElement`

SVG geometry node representing the mark.

##### x0

`number`

First rectangle x coordinate.

##### y0

`number`

First rectangle y coordinate.

##### x1

`number`

Second rectangle x coordinate.

##### y1

`number`

Second rectangle y coordinate.

#### Returns

`boolean`

`true` when the node intersects the rectangle.

***

### onSelectionUpdated()

> `protected` **onSelectionUpdated**(): `void`

Defined in: [plot-base-interactive.ts:1051](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1051)

Hook invoked after mark selection styles have been refreshed.

#### Returns

`void`

***

### render()

> `abstract` **render**(): `void`

Defined in: [plot-base-data.ts:475](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L475)

Renders plot DOM, SVG, or HTML nodes for the current internal state.

#### Returns

`void`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`render`](PlotBaseData.md#render)

***

### renderHoverParts()

> `protected` **renderHoverParts**(): `void`

Defined in: [plot-base-interactive.ts:539](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L539)

Draws or clears the partial marks of a hover from another view.

#### Returns

`void`

***

### renderProvenancePath()

> `protected` **renderProvenancePath**(): `void`

Defined in: [plot-base-interactive.ts:374](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L374)

Draws, updates, or removes the provenance path widget under the plot.

#### Returns

`void`

***

### renderSegregatedMarks()

> `protected` **renderSegregatedMarks**(): `void`

Defined in: [plot-base-interactive.ts:536](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L536)

Draws, updates, or clears the partial marks of the segregated view from
`segregatedSelection` (`RegisteredPlot` overrides it).

#### Returns

`void`

***

### renderSelection()

> `protected` **renderSelection**(): `void`

Defined in: [plot-base-interactive.ts:1030](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1030)

#### Returns

`void`

***

### resolveSelectionFromRects()

> `protected` **resolveSelectionFromRects**(`activeBrushes`): `number`[]

Defined in: [plot-base-interactive.ts:1059](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L1059)

Resolves selected source ids by testing rendered marks against brush rectangles.

#### Parameters

##### activeBrushes

`Map`\<`string`, \[`number`, `number`, `number`, `number`\]\>

Active brush rectangles keyed by brush host id.

#### Returns

`number`[]

Selected source feature ids.

***

### resolveSize()

> `protected` **resolveSize**(): `void`

Defined in: [plot-base-data.ts:233](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L233)

Resolves the plot size before a draw. With `width: 'auto'` the width is
the content width of the host element.

#### Returns

`void`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`resolveSize`](PlotBaseData.md#resolvesize)

***

### resolveTransformResult()

> `protected` **resolveTransformResult**(`result`): [`ResolvedPlotTransform`](../type-aliases/ResolvedPlotTransform.md)

Defined in: [plot-base-data.ts:483](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L483)

Maps an executed transform into the rendered row schema that the plot draws.

#### Parameters

##### result

[`ExecutedPlotTransform`](../type-aliases/ExecutedPlotTransform.md)

Executed transform.

#### Returns

[`ResolvedPlotTransform`](../type-aliases/ResolvedPlotTransform.md)

Normalized rendered rows plus any transformed binding metadata.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`resolveTransformResult`](PlotBaseData.md#resolvetransformresult)

***

### rowIdOf()

> `protected` **rowIdOf**(`d`): `string` \| `undefined`

Defined in: [plot-base-data.ts:356](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L356)

Returns the provenance id of a rendered row.

#### Parameters

##### d

`unknown`

Bound datum of a mark.

#### Returns

`string` \| `undefined`

Row id, or `undefined` when the datum is not a rendered row.

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`rowIdOf`](PlotBaseData.md#rowidof)

***

### segregatedParts()

> `protected` **segregatedParts**(): [`SegregatedPart`](../type-aliases/SegregatedPart.md)[]

Defined in: [plot-base-interactive.ts:567](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L567)

#### Returns

[`SegregatedPart`](../type-aliases/SegregatedPart.md)[]

***

### selectionEventData()

> `protected` **selectionEventData**(): [`PlotEventData`](../type-aliases/PlotEventData.md)

Defined in: [plot-base-interactive.ts:496](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L496)

Builds the event payload for the current selection.

Aggregating plots add the share of each selected feature covered by the
selected marks, so receiving one-to-one plots can split their marks.

#### Returns

[`PlotEventData`](../type-aliases/PlotEventData.md)

Selected source IDs, plus coverage and/or series membership when available.

***

### setHover()

> **setHover**(`selection`): `void`

Defined in: [plot-base-interactive.ts:847](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L847)

Highlights the marks of these source features with the hover color, without changing selection.

#### Parameters

##### selection

`number`[]

Source feature ids to hover; an empty list clears the external hover.

#### Returns

`void`

***

### setRenderColorAttribute()

> `protected` **setRenderColorAttribute**(`attribute`): `void`

Defined in: [plot-base-data.ts:515](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L515)

Updates the active render-time color binding.

#### Parameters

##### attribute

`string` \| `undefined`

Dot-path attribute to use for color, or `undefined` to clear it.

#### Returns

`void`

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`setRenderColorAttribute`](PlotBaseData.md#setrendercolorattribute)

***

### setSelection()

> **setSelection**(`selection`, `shares?`): `void`

Defined in: [plot-base-interactive.ts:302](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L302)

Applies an externally authored selection to the plot.

#### Parameters

##### selection

`number`[]

Source feature ids to highlight.

##### shares?

`Partial`\<`Record`\<`number`, \{ `feature?`: [`FeatureShare`](../type-aliases/FeatureShare.md); `series?`: [`SeriesShare`](../type-aliases/SeriesShare.md)[]; \}\>\>

Optional selected series and coverage, keyed by feature index.

#### Returns

`void`

***

### supportsSegregatedView()

> `protected` **supportsSegregatedView**(): `boolean`

Defined in: [plot-base-interactive.ts:528](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L528)

Whether the plot draws segregated marks. An extension hook for subclasses;
`RegisteredPlot` overrides it.

#### Returns

`boolean`

`true` when `renderSegregatedMarks()` is implemented for the current configuration.

***

### supportsTopK()

> `protected` **supportsTopK**(): `boolean`

Defined in: [plot-base-data.ts:201](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-data.ts#L201)

Whether the plot can render a top-k cut of its rows. An extension hook for
subclasses; `RegisteredPlot` overrides it.

#### Returns

`boolean`

`true` when rows have a label (`axis[0]`) and a rankable value (`axis[1]`).

#### Inherited from

[`PlotBaseData`](PlotBaseData.md).[`supportsTopK`](PlotBaseData.md#supportstopk)

***

### updateCollection()

> **updateCollection**(`collection`): `void`

Defined in: [plot-base-interactive.ts:240](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/plot-base-interactive.ts#L240)

Replaces the source collection, clears interaction and hover state, and redraws.

If validation or drawing fails, restores the previous collection, selection, hover state,
and rendered plot before rethrowing the error.

#### Parameters

##### collection

`FeatureCollection`\<`Geometry` \| `null`, `GeoJsonProperties`\>

New GeoJSON collection to render.

#### Returns

`void`

#### Throws

If the replacement collection is invalid for the plot's attributes or fails to draw.
