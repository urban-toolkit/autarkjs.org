# Interface: JsonLatLngGeometryColumns

Defined in: autk-db/src/use-cases/load-json/interfaces.ts:19

Describes how to build point geometry from explicit latitude and longitude JSON fields.

## Example

```ts
const columns: JsonLatLngGeometryColumns = { latColumnName: 'lat', longColumnName: 'lng' };
```

## Properties

### latColumnName

> **latColumnName**: `string`

Defined in: autk-db/src/use-cases/load-json/interfaces.ts:21

Name of the field that stores latitude values used to create point geometries.

***

### longColumnName

> **longColumnName**: `string`

Defined in: autk-db/src/use-cases/load-json/interfaces.ts:23

Name of the field that stores longitude values used to create point geometries.
