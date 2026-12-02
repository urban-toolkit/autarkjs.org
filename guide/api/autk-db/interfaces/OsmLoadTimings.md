# Interface: OsmLoadTimings

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:38

## Properties

### boundariesProcessingMs

> **boundariesProcessingMs**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:46

Time in ms to insert boundary elements into DuckDB (excludes HTTP download).

***

### boundaryElementCount

> **boundaryElementCount**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:42

Number of elements in the boundary dataset.

***

### layers

> **layers**: [`LayerLoadTimings`](LayerLoadTimings.md)[]

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:48

Per-layer timing and feature count details (populated when autoLoadLayers is used).

***

### osmDataProcessingMs

> **osmDataProcessingMs**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:44

Time in ms to insert OSM elements into DuckDB (excludes HTTP download).

***

### osmElementCount

> **osmElementCount**: `number`

Defined in: autk-db/src/use-cases/load-osm-overpass/interfaces.ts:40

Number of OSM elements (nodes + ways + relations) in the main dataset.
