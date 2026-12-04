# Interface: RasterBandMetadata

Defined in: [autk-db/src/interfaces.ts:75](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/interfaces.ts#L75)

Metadata for one raster band exposed by a GeoTIFF-backed table.

Used by raster-aware consumers to present labels and target individual bands.

## Properties

### categories?

> `optional` **categories?**: `string`[]

Defined in: [autk-db/src/interfaces.ts:81](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/interfaces.ts#L81)

When present, each integer cell value indexes this ordered list of class names.

***

### id

> **id**: `string`

Defined in: [autk-db/src/interfaces.ts:77](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/interfaces.ts#L77)

Internal band identifier used by raster operations.

***

### label

> **label**: `string`

Defined in: [autk-db/src/interfaces.ts:79](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/interfaces.ts#L79)

Human-readable label shown in UI controls and outputs.
