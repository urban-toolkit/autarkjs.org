# Interface: CameraSample

Defined in: [viewpoint.ts:34](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L34)

Concrete camera sample resolved from a view origin.

## Properties

### collectionIndex

> **collectionIndex**: `number`

Defined in: [viewpoint.ts:36](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L36)

Index used to align sampled results back to the resolved collection or window layout.

***

### eye

> **eye**: \[`number`, `number`, `number`\]

Defined in: [viewpoint.ts:39](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L39)

Camera eye position in world space.

***

### lookAt

> **lookAt**: \[`number`, `number`, `number`\]

Defined in: [viewpoint.ts:42](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-compute/src/viewpoint.ts#L42)

Look-at point paired with the sampled eye position.
