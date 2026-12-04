# Type Alias: ColorMapOptions

> **ColorMapOptions** = `object` & \{ `colors?`: `never`; `interpolator`: [`ColorMapInterpolator`](../enumerations/ColorMapInterpolator.md); `type?`: `never`; \} \| [`CustomColorPalette`](CustomColorPalette.md) & `object` \| \{ `colors?`: `never`; `interpolator?`: `never`; `type?`: `never`; \}

Defined in: [types-colormap.ts:172](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-core/src/types-colormap.ts#L172)

Optional colormap settings for choosing a scale, configuring its domain, or both.

## Type Declaration

### domainSpec?

> `optional` **domainSpec?**: [`ColorMapDomainSpec`](ColorMapDomainSpec.md)
