# Interface: SetViewParams

Defined in: autk-map/src/api.ts:63

Geographic navigation independent of imagery, vectors, and elevation sources.

## Properties

### center

> **center**: `object`

Defined in: autk-map/src/api.ts:65

WGS84 center in named latitude/longitude degrees, regardless of workspace CRS.

#### latitude

> **latitude**: `number`

#### longitude

> **longitude**: `number`

***

### projection?

> `optional` **projection?**: `CameraProjection`

Defined in: autk-map/src/api.ts:69

Projection for the new view. Omit to keep the persistent projection.

***

### zoom?

> `optional` **zoom?**: `number`

Defined in: autk-map/src/api.ts:67

Web Mercator zoom using a 256-pixel reference tile; defaults to 12.
