# Function: checkTransform()

> **checkTransform**(`definition`, `collection`, `options?`, `columns?`): `string`[]

Defined in: [provenance/validate.ts:238](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-plot/src/provenance/validate.ts#L238)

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
