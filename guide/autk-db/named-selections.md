---
package: autk-db
title: Named selections
outline: deep
---

<script setup>
const selectionCode = `
import { NamedSelection } from '@urban-toolkit/autk-core';
import { AutkDb, selectionSql } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();

await db.loadJson({
  outputTableName: 'observations',
  jsonFileUrl: '/data/observations.json',
});

const selection = new NamedSelection('Lower Manhattan', '#126a82');
selection.addPlace({
  kind: 'region',
  ring: [
    [-74.025, 40.700], [-74.000, 40.700], [-74.000, 40.720],
    [-74.025, 40.720], [-74.025, 40.700],
  ],
});

const layout = { observation: { location: ['lon', 'lat'] } };
const where = selectionSql(selection, layout, { at: ['observation'] });
const rows = await db.rawQuery({
  query: 'SELECT id, label FROM observations WHERE ' + where + ' ORDER BY id',
  output: { type: 'RETURN_OBJECT' },
});
console.log('observations: ' + rows.length + ' rows');
console.log(rows.slice(0, 3));
`

const flowCode = `
import { NamedSelection } from '@urban-toolkit/autk-core';
import { AutkDb, selectionSql } from '@urban-toolkit/autk-db';

const db = new AutkDb();
await db.init();

await db.loadJson({
  outputTableName: 'trips',
  jsonFileUrl: '/data/trips.json',
});

const lowerManhattan = {
  kind: 'region',
  ring: [
    [-74.025, 40.700], [-74.000, 40.700], [-74.000, 40.720],
    [-74.025, 40.720], [-74.025, 40.700],
  ],
};
const midtown = {
  kind: 'region',
  ring: [
    [-73.998, 40.748], [-73.972, 40.748], [-73.972, 40.765],
    [-73.998, 40.765], [-73.998, 40.748],
  ],
};

const selection = new NamedSelection('Commute', '#126a82');
selection.addFlow({
  from: lowerManhattan,
  to: midtown,
  a: [-74.012, 40.710],
  b: [-73.985, 40.756],
});

const layout = {
  pickup: { location: ['pickup_lon', 'pickup_lat'] },
  dropoff: { location: ['dropoff_lon', 'dropoff_lat'] },
};

const where = selectionSql(selection, layout, { flow: ['pickup', 'dropoff'] });
const rows = await db.rawQuery({
  query: 'SELECT id, label FROM trips WHERE ' + where + ' ORDER BY id',
  output: { type: 'RETURN_OBJECT' },
});
console.log('trips: ' + rows.length + ' rows');
console.log(rows.slice(0, 3));
`
</script>

<style scoped>
.introduction-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}
</style>

<div class="introduction-page">

# Named selections

<ApiOnly mode="grammar">

:::info autk-grammar support
`NamedSelection` and `selectionSql()` are currently available in `autark` and will be exposed in `autk-grammar` in a future release. Today, `autk-grammar` wires interactive selections declaratively through `links` and `grammar.events`.
:::

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
`NamedSelection` and `selectionSql()` are currently available in `autark` and will be exposed in `pyautark` in a future release. Today, `pyautark` wires interactive selections through `ak.point()`, `ak.interval()`, `ak.Link()`, and widget attributes such as `w.selections` and `w.picked`.
:::

</ApiOnly>

A [`NamedSelection`](/api/autk-core/classes/NamedSelection) is a named, colored group of **places** and directed **flows**. Because it is a plain data structure decoupled from any specific map or table, you can edit it interactively on a map and pass it to `selectionSql()` to filter DuckDB tables with SQL.

Feature places identify records by their **semantic IDs** (`string` or `number`) rather than row positions. Regions always store a closed WGS84 `[longitude, latitude]` ring, even when the database workspace uses a projected coordinate system.

## Query a region

This example loads observations from `/data/observations.json` and selects the two points inside the Lower Manhattan region. Try adjusting the ring coordinates and rerunning it.

<ClientOnly>
  <CodePlayground :code="selectionCode" out="console" :auto-run="false" />
</ClientOnly>

The spatial extension is loaded automatically by `db.init()`. The playground destroys this database before rerunning or leaving the page; in an application, call `await db.destroy()` when you no longer need the data.

:::info Table layout
The [`TableLayout`](/api/autk-db/type-aliases/TableLayout) object maps each named place on a row (such as `observation`, `pickup`, or `dropoff`) to its columns: scalar `{ location: ['lon', 'lat'] }` (defaults to `EPSG:4326`), a DuckDB `{ geometry: 'geometry', crs: 'EPSG:32618' }` column (defaults to `EPSG:3395`; pass `crs` if it differs), or `{ links: { zones: 'zone_id' } }` for semantic feature IDs. Selection rings stay in WGS84 and are transformed to the declared CRS automatically.
:::

## Places and flows

Passing `{ at: ['pickup', 'dropoff'] }` matches a place at **either** named location. For a directed origin–destination condition, pass `flow` instead. The example below loads `/data/trips.json` and selects only trips going from Lower Manhattan to Midtown (reversing `['pickup', 'dropoff']` selects the return trip).

<ClientOnly>
  <CodePlayground :code="flowCode" out="console" :auto-run="false" />
</ClientOnly>

The selection must contain flows with `from` and `to` places, and reversing them reverses the SQL condition. Arrow anchors `a` and `b` control display only and do not add extra predicates. See [Manhattan taxi flows](/gallery/examples/a09) for interactive region drawing, live SQL, and linked subset charts.

For a standalone region without a named group, use [`regionPredicate()`](/api/autk-db/functions/regionPredicate) with scalar coordinates (`regionPredicate(ring, ['lon', 'lat'])`) or a geometry column (`regionPredicate(ring, 'geometry', 'EPSG:3395')`). Boundaries count as inside (`ST_Covers`). SQL regions must be closed, have at least four vertices including the closing point, contain finite coordinates, and not self-intersect.

:::warning Trusted SQL boundaries
Identifiers and feature values are quoted by the helpers, and [`rawQuery()`](./analyzing-data#raw-sql) accepts only one `SELECT` or `WITH` statement. A custom `region` callback supplies **trusted SQL** and is not a sandbox for untrusted user input.
:::

## Next steps

- [Selections](../autk-map/selections) covers creating groups, drawing, moving, undoing, and deleting regions on a map.
- [`selectionSql`](/api/autk-db/functions/selectionSql) and [`regionPredicate`](/api/autk-db/functions/regionPredicate) list the complete function signatures.

</div>
