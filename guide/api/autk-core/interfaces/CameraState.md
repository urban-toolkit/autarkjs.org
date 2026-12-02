# Interface: CameraState

Defined in: camera.ts:58

Serializable camera snapshot. Viewport dimensions and the map origin are not part of the snapshot.

## Extends

- [`CameraData`](CameraData.md)

## Properties

### direction

> **direction**: \[`number`, `number`, `number`\]

Defined in: camera.ts:62

World-space forward vector, retained separately from the rounded look-at point.

***

### eye

> **eye**: `number`[]

Defined in: camera.ts:25

Initial eye (camera) position in world space.

#### Inherited from

[`CameraData`](CameraData.md).[`eye`](CameraData.md#eye)

***

### far

> **far**: `number`

Defined in: camera.ts:67

***

### fovyRadians

> **fovyRadians**: `number`

Defined in: camera.ts:65

***

### framingDistance

> **framingDistance**: `number`

Defined in: camera.ts:64

View scale as the framing distance, independent of the stored look-at point.

***

### lookAt

> **lookAt**: `number`[]

Defined in: camera.ts:27

Point the camera looks at in world space.

#### Inherited from

[`CameraData`](CameraData.md).[`lookAt`](CameraData.md#lookat)

***

### near

> **near**: `number`

Defined in: camera.ts:66

***

### orthographicBounds

> **orthographicBounds**: \{ `bottom`: `number`; `left`: `number`; `right`: `number`; `top`: `number`; \} \| `null`

Defined in: camera.ts:69

Optional override for a fixed top-down orthographic view.

***

### projection

> **projection**: [`CameraProjection`](../type-aliases/CameraProjection.md)

Defined in: camera.ts:60

Persistent projection; fixed bounds override it until the next reset.

***

### up

> **up**: `number`[]

Defined in: camera.ts:23

World-space up vector.

#### Inherited from

[`CameraData`](CameraData.md).[`up`](CameraData.md#up)
