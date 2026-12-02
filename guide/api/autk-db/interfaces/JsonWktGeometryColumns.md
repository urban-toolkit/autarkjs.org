# Interface: JsonWktGeometryColumns

Defined in: autk-db/src/use-cases/load-json/interfaces.ts:32

Describes how to build geometry from a single WKT JSON field.

## Example

```ts
const columns: JsonWktGeometryColumns = { wktColumnName: 'geom' };
```

## Properties

### wktColumnName

> **wktColumnName**: `string`

Defined in: autk-db/src/use-cases/load-json/interfaces.ts:34

Name of the field that stores WKT geometry text such as `POINT(...)` or `POLYGON(...)`.
