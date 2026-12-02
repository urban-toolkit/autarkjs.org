# Interface: LayerLoadTimings

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:27

## Properties

### featureCount

> **featureCount**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:35

Number of GeoJSON features in the loaded layer.

***

### layerName

> **layerName**: `string`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:28

***

### layerType

> **layerType**: `string`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:29

***

### loadMs

> **loadMs**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:33

Time in ms to run the SQL query that extracts this layer from the OSM table (excludes HTTP).

***

### tagSet?

> `optional` **tagSet?**: `string`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:31

Name of the custom tag set, when this timing describes a tag-selected layer.
