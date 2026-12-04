# Interface: CsvLatLngGeometryColumns

Defined in: [autk-db/src/use-cases/load-csv/interfaces.ts:24](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/use-cases/load-csv/interfaces.ts#L24)

Describes how to build point geometry from explicit latitude and longitude columns.

Use this shape when coordinate values exist in custom columns or arrive in a CRS that must be transformed.

## Example

```ts
const geometryColumns: CsvLatLngGeometryColumns = {
  latColumnName: 'lat',
  longColumnName: 'lng',
};
```

## Properties

### latColumnName

> **latColumnName**: `string`

Defined in: [autk-db/src/use-cases/load-csv/interfaces.ts:26](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/use-cases/load-csv/interfaces.ts#L26)

Name of the column that stores latitude values used to create point geometries.

***

### longColumnName

> **longColumnName**: `string`

Defined in: [autk-db/src/use-cases/load-csv/interfaces.ts:28](https://github.com/urban-toolkit/autark/blob/3fe71be83d35e7f565a1c799ed428321afb445b1/autk-db/src/use-cases/load-csv/interfaces.ts#L28)

Name of the column that stores longitude values used to create point geometries.
