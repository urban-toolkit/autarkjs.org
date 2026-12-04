# Function: checkTransform()

> **checkTransform**(`definition`, `collection`, `options?`, `columns?`): `string`[]

Defined in: [provenance/validate.ts:238](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-plot/src/provenance/validate.ts#L238)

Runs a registered transform on sample data and checks its provenance.

## Parameters

### definition

[`TransformDefinition`](../type-aliases/TransformDefinition.md)

Transform contract to check.

### collection

`FeatureCollection`\<`Geometry` \| `null`, `GeoJsonProperties`\>

Sample features.

### options?

`Record`\<`string`, `unknown`\> = `{}`

`transform.options` to run with.

### columns?

`string`[] = `[]`

Source columns, as in `attributes.axis` without `'@transform'`.

## Returns

`string`[]

Violations, empty when the transform honors the contract.

## Example

```ts
const violations = checkTransform(registeredTransform('by-initial'), geojson, {}, ['name']);
if (violations.length > 0) console.warn(violations.join('\n'));
```
