# Enumeration: ColorMapDomainStrategy

Defined in: [types-colormap.ts:19](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-colormap.ts#L19)

Strategies for deriving a colormap domain.

The selected strategy determines whether the domain is supplied directly,
computed from numeric min/max values, or computed from numeric percentiles.

## Enumeration Members

### MIN\_MAX

> **MIN\_MAX**: `"minMax"`

Defined in: [types-colormap.ts:23](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-colormap.ts#L23)

Derive the domain from the observed minimum and maximum values.

***

### PERCENTILE

> **PERCENTILE**: `"percentile"`

Defined in: [types-colormap.ts:25](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-colormap.ts#L25)

Derive the domain from lower and upper percentiles.

***

### USER

> **USER**: `"user"`

Defined in: [types-colormap.ts:21](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-colormap.ts#L21)

Use the caller-provided domain verbatim.
