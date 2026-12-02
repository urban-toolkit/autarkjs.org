# Interface: LoadGeojsonParams

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:7

Parameters for loading a GeoJSON FeatureCollection into DuckDB as a spatial layer.

## Properties

### boundingBox?

> `optional` **boundingBox?**: `BoundingBox`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:17

Optional bounding box to clip or intersect geometries during import.

***

### geojsonFileUrl?

> `optional` **geojsonFileUrl?**: `string`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:9

URL pointing to a GeoJSON FeatureCollection file.

***

### geojsonObject?

> `optional` **geojsonObject?**: `FeatureCollection`\<`Geometry`, `GeoJsonProperties`\>

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:11

In-memory GeoJSON FeatureCollection object.

***

### layerType?

> `optional` **layerType?**: `LayerType`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:23

Explicitly set the layer type. If omitted, the type is auto-detected from the first feature's geometry.

***

### outputTableName

> **outputTableName**: `string`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:13

Desired output table name to create in DuckDB.

***

### sourceCrs?

> `optional` **sourceCrs?**: `string`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:15

CRS of the input GeoJSON data. Defaults to EPSG:4326.

***

### workspace?

> `optional` **workspace?**: `string`

Defined in: autk-db/src/use-cases/load-geojson/interfaces.ts:19

Optional workspace (schema) name. Defaults to `autk` when omitted.
