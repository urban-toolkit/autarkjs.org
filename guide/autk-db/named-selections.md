---
package: autk-db
title: Named selections and SQL
outline: deep
---

<script setup>
const selectionCode = `
import { NamedSelection } from '@urban-toolkit/autk-core'
import { AutkDb, selectionSql } from '@urban-toolkit/autk-db'

const db = new AutkDb()
await db.init()
await db.loadJson({
  outputTableName: 'observations',
  jsonObject: [
    { id: 1, label: 'Battery Park', lon: -74.016, lat: 40.704 },
    { id: 2, label: 'Financial District', lon: -74.010, lat: 40.710 },
    { id: 3, label: 'Midtown', lon: -73.985, lat: 40.758 },
  ],
})
const selection = new NamedSelection('Lower Manhattan', '#126a82')
selection.addPlace({ kind: 'region', ring: [
  [-74.025, 40.700], [-74.000, 40.700], [-74.000, 40.720],
  [-74.025, 40.720], [-74.025, 40.700],
] })
const layout = { observation: { location: ['lon', 'lat'] } }
const where = selectionSql(selection, layout, { at: ['observation'] })
console.log(await db.rawQuery({
  query: 'SELECT id, label FROM observations WHERE ' + where + ' ORDER BY id',
  output: { type: 'RETURN_OBJECT' },
}))
`
</script>

# Named selections and SQL

A [`NamedSelection`](/api/autk-core/classes/NamedSelection) is a named, colored group of **places** and directed **flows**. It is independent of the DOM and database. A map can edit it; `selectionSql()` turns it into a condition on your table.

Unlike `MapEvent.CLICK` or plot selections, feature places contain **semantic IDs** (`string` or `number`), not positions in a collection. A region contains a closed WGS84 `[longitude, latitude]` ring, even when the map or database uses a projected workspace.

## Query a drawn region

This self-contained example selects two observations. Change the region's bounds or the point coordinates and rerun it.

<ClientOnly>
  <CodePlayground :code="selectionCode" out="console" :auto-run="false" />
</ClientOnly>

The spatial extension is loaded by `db.init()`. The playground releases this database before rerunning or leaving the page; an application should call `await db.destroy()` when it no longer needs the data.

## Declare where rows are located

A [`TableLayout`](/api/autk-db/type-aliases/TableLayout) describes each named place of a row:

```ts
const layout = {
  pickup: { location: ['pickup_lon', 'pickup_lat'] },
  dropoff: { location: ['dropoff_lon', 'dropoff_lat'] },
}
```

- Scalar `location` columns default to `EPSG:4326`.
- A DuckDB `geometry` column defaults to the workspace default, `EPSG:3395`. Supply `crs` if the actual column uses another CRS; it is not inferred from a particular database instance.
- `links: { zones: 'pickup_zone_id' }` relates a row to a semantic feature ID in a layer named `zones`.

For projected data, use `{ geometry: 'geometry', crs: 'EPSG:32618' }`. Rings stay WGS84; the compiler transforms them to the declared coordinate system.

## Places and flows

`{ at: ['pickup', 'dropoff'] }` matches a place at **either** named location. For a directed origin–destination condition, use:

```ts
const where = selectionSql(selection, layout, { flow: ['pickup', 'dropoff'] })
```

The selection must contain flows with `from` and `to` places; reversing them changes the condition. Arrow anchors `a` and `b` describe its display, not extra SQL predicates. See [Manhattan taxi flows](/gallery/examples/a09) for native drawing, live SQL, and linked subset charts.

For a region without a named group, use `regionPredicate(ring, ['lon', 'lat'])` or `regionPredicate(ring, 'geometry', 'EPSG:3395')`. Boundaries count as inside (`ST_Covers`). SQL regions must be closed, have at least four vertices including the closing point, contain finite coordinates, and not self-intersect.

Identifiers and feature values are quoted by the helpers. A custom `region` callback supplies **trusted SQL**, not a sandbox for untrusted input. [`rawQuery()`](./analyzing-data#raw-sql) still accepts only one SELECT/CTE statement.

## Next steps

- [Selections and region editing](../autk-map/selections) — create groups, draw, move, undo, and delete.
- [`selectionSql`](/api/autk-db/functions/selectionSql) and [`regionPredicate`](/api/autk-db/functions/regionPredicate) — complete signatures.
