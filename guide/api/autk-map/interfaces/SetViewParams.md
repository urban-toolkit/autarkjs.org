# Interface: SetViewParams

Defined in: [autk-map/src/api.ts:65](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L65)

Geographic navigation independent of imagery, vectors, and elevation sources.

## Properties

### center

> **center**: `object`

Defined in: [autk-map/src/api.ts:67](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L67)

WGS84 center in named latitude/longitude degrees, regardless of workspace CRS.

#### latitude

> **latitude**: `number`

#### longitude

> **longitude**: `number`

***

### projection?

> `optional` **projection?**: `CameraProjection`

Defined in: [autk-map/src/api.ts:71](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L71)

Projection for the new view. Omit to keep the persistent projection.

***

### zoom?

> `optional` **zoom?**: `number`

Defined in: [autk-map/src/api.ts:69](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-map/src/api.ts#L69)

Web Mercator zoom using a 256-pixel reference tile; defaults to 12.
