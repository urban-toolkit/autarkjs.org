# Interface: LoadGeoTiffParams

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:10

## Properties

### categoricalRgb?

> `optional` **categoricalRgb?**: [`CategoricalRgbPalette`](../type-aliases/CategoricalRgbPalette.md)

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:37

Decode a three-band RGB GeoTIFF into one scalar band of named classes.

***

### geotiffArrayBuffer?

> `optional` **geotiffArrayBuffer?**: `ArrayBuffer`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:14

Raw ArrayBuffer of an already-fetched GeoTIFF file.

***

### geotiffFileUrl?

> `optional` **geotiffFileUrl?**: `string`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:12

URL of the GeoTIFF file to fetch and load.

***

### maxRasterCells?

> `optional` **maxRasterCells?**: `number`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:30

Maximum number of raster cells to decode into memory.
Larger rasters are downsampled to fit this limit.
Defaults to 1 000 000.

***

### outputTableName

> **outputTableName**: `string`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:16

Name of the output DuckDB table.

***

### resampleMethod?

> `optional` **resampleMethod?**: `"nearest"` \| `"bilinear"`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:35

Resampling method used when downsampling large rasters.
Defaults to `'bilinear'`. Categorical RGB imports always use nearest-neighbor.

***

### sourceCrs?

> `optional` **sourceCrs?**: `string`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:24

CRS of the input GeoTIFF file (source).

Defaults to `EPSG:4326` (lat/lng) when omitted.
The raster extent metadata will be transformed from this CRS to the workspace CRS.
If the raster is not in `EPSG:4326`, pass the correct CRS explicitly.

***

### workspace?

> `optional` **workspace?**: `string`

Defined in: autk-db/src/use-cases/load-geotiff/interfaces.ts:38
