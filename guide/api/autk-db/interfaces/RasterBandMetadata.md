# Interface: RasterBandMetadata

Defined in: autk-db/src/interfaces.ts:75

Metadata for one raster band exposed by a GeoTIFF-backed table.

Used by raster-aware consumers to present labels and target individual bands.

## Properties

### categories?

> `optional` **categories?**: `string`[]

Defined in: autk-db/src/interfaces.ts:81

When present, each integer cell value indexes this ordered list of class names.

***

### id

> **id**: `string`

Defined in: autk-db/src/interfaces.ts:77

Internal band identifier used by raster operations.

***

### label

> **label**: `string`

Defined in: autk-db/src/interfaces.ts:79

Human-readable label shown in UI controls and outputs.
