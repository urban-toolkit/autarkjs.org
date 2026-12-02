# Interface: Heightfield

Defined in: heightfield.ts:20

Local-space grid of scalar height samples.

The grid is stored row-major in `data` and aligned to `bounds`, whose
coordinates are already shifted by the supplied map origin.

## Properties

### bounds

> **bounds**: \[`number`, `number`, `number`, `number`\]

Defined in: heightfield.ts:40

Local-space bounds as `[minX, minY, maxX, maxY]`.

***

### cellSizeX

> **cellSizeX**: `number`

Defined in: heightfield.ts:30

Local-space distance between adjacent samples along X.

***

### cellSizeY

> **cellSizeY**: `number`

Defined in: heightfield.ts:32

Local-space distance between adjacent samples along Y.

***

### data

> **data**: `Float32Array`

Defined in: heightfield.ts:38

Row-major heights. Missing values default to zero, or remain NaN for validation when requested.

***

### height

> **height**: `number`

Defined in: heightfield.ts:24

Number of grid samples along the Y axis.

***

### maxHeight

> **maxHeight**: `number`

Defined in: heightfield.ts:36

Largest finite height value found in the source data.

***

### minHeight

> **minHeight**: `number`

Defined in: heightfield.ts:34

Smallest finite height value found in the source data.

***

### originX

> **originX**: `number`

Defined in: heightfield.ts:26

Local-space X coordinate of the first grid sample.

***

### originY

> **originY**: `number`

Defined in: heightfield.ts:28

Local-space Y coordinate of the first grid sample.

***

### width

> **width**: `number`

Defined in: heightfield.ts:22

Number of grid samples along the X axis.
