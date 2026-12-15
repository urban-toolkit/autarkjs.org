---
package: autk-db
title: Updating tables
---

<script setup>
const replaceLayerCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});

const layer = await db.getLayer('neighborhoods');
layer.features.forEach((f) => { f.properties.highlighted = true; });

await db.updateTable({
  tableName: 'neighborhoods',
  strategy: 'replace',
  data: layer,
});

const updated = await db.getLayer('neighborhoods');
console.log('neighborhoods: ' + updated.features.length + ' features');
console.log(updated.features.slice(0, 3).map((f) => f.properties));
`

const replaceRowsCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
});

const rows = (await db.getTable('noise')).filter((row) => row.key < 20);

await db.updateTable({
  tableName: 'noise',
  strategy: 'replace',
  data: rows,
});

const updated = await db.getTable('noise');
console.log('noise: ' + updated.length + ' rows');
console.log(updated.slice(0, 3));
`

const updateByIdCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadCsv({
  csvFileUrl: '/data/mnt_noise.csv',
  outputTableName: 'noise',
});

const updates = [
  {
    key: 1,
    Latitude: 40.76586811059,
    Longitude: -73.9767153788,
    date: '2025-04-01 00:00:00',
  },
  {
    key: 3,
    Latitude: 40.80482559994,
    Longitude: -73.95420539322,
    date: '2025-04-01 00:30:00',
  },
];

await db.updateTable({
  tableName: 'noise',
  strategy: 'update',
  idColumn: 'key',
  data: updates,
});

const rows = await db.getTable('noise');
console.log('noise: ' + rows.length + ' rows');
console.log(rows.slice(0, 3));
`

const updateByIdGrammar = `{
  data: [
    {
      type: 'csv',
      csvFileUrl: '/data/mnt_noise.csv',
      outputTableName: 'noise',
    },
    {
      type: 'update',
      dataRef: 'noise',
      strategy: 'update',
      idColumn: 'key',
      jsonObject: [
        {
          key: 1,
          Latitude: 40.76586811059,
          Longitude: -73.9767153788,
          date: '2025-04-01 00:00:00',
        },
        {
          key: 3,
          Latitude: 40.80482559994,
          Longitude: -73.95420539322,
          date: '2025-04-01 00:30:00',
        },
      ],
    },
  ],
}`

const removeLayerCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
  geojsonFileUrl: '/data/mnt_neighs.geojson',
  outputTableName: 'neighborhoods',
});
await db.loadJson({
  jsonFileUrl: '/data/events.json',
  outputTableName: 'events',
});

await db.removeLayer('neighborhoods');

const rows = await db.getTable('events');
console.log('events: ' + rows.length + ' rows');
console.log(rows.slice(0, 3));
`

const removeLayerGrammar = `{
  data: [
    {
      type: 'geojson',
      geojsonFileUrl: '/data/mnt_neighs.geojson',
      outputTableName: 'neighborhoods',
      coordinateFormat: 'EPSG:4326',
    },
    {
      type: 'json',
      jsonFileUrl: '/data/events.json',
      outputTableName: 'events',
    },
    {
      type: 'drop',
      dataRef: 'neighborhoods',
    },
  ],
}`
</script>

<style scoped>
.introduction-page :is(p, li, .custom-block p, .custom-block li, h1, h2, h3, h4, h5, h6) {
  text-align: justify;
}

.introduction-page table th:first-child,
.introduction-page table td:first-child {
  width: 35%;
}
</style>

<div class="introduction-page">

# Updating tables

Once a table is loaded into DuckDB, you can replace its contents, update matching records by ID, or remove the table from the active [workspace](./workspaces.md) without creating a new table name.

<ApiOnly mode="js">

With `AutkDb`, [`updateTable()`](/api/autk-db/classes/AutkDb#updatetable) modifies an existing table in the active workspace and returns the updated table metadata, while [`removeLayer()`](/api/autk-db/classes/AutkDb#removelayer) drops it.

</ApiOnly>

<ApiOnly mode="grammar">

In `autk-grammar`, declare `{ type: 'update', dataRef, strategy, ... }` in the spec's `data` array to replace or update an existing table inline, and `{ type: 'drop', dataRef }` to remove one.

</ApiOnly>

<ApiOnly mode="python">

:::info pyautark support
[Python preview](/pyautark/#preview-examples) · Use `ak.Update(table, "update", rows=rows, id_column="id")` to change matching rows, `ak.Update(table, "replace", rows=rows)` to replace a plain table or `ak.Drop(table)` to remove it. Operations run in spec order.
:::

</ApiOnly>

## Replace a table

Use the `replace` strategy when the entire dataset should be swapped with a new version under the same table name. Internally, Autark drops the previous table and recreates it from the new input.

### Vector layers

For renderable vector tables, pass a GeoJSON `FeatureCollection`. In this example, `neighborhoods` is loaded from GeoJSON, enriched with a `highlighted` property, and written back with `strategy: 'replace'`.

<ClientOnly>
  <CodePlayground :code="replaceLayerCode" out="console" :auto-run="false" />
</ClientOnly>

### Tabular data

For JSON or CSV tables without geometry, pass an array of plain objects. Because the whole table is recreated, rows can be added, removed, or reordered freely.

<ClientOnly>
  <CodePlayground :code="replaceRowsCode" out="console" :auto-run="false" />
</ClientOnly>

:::tip When to prefer `replace`
Use `replace` when you already have the full next version of the dataset in memory. It is the most predictable option because the final table is determined entirely by the new input.
:::

## Update records

Use the `update` strategy to match incoming records against existing rows using `idColumn`. The `idColumn` can name a direct column such as `key` or `id`, or a nested GeoJSON property path such as `properties.building_id`.

<ClientOnly>
  <CodePlayground :code="updateByIdCode" :grammar-spec="updateByIdGrammar" out="console" :auto-run="false" />
</ClientOnly>

Incoming rows are **full-row replacements**, not partial patches, so each row must include the target table's columns.

:::warning Layer updates versus tabular updates
- **Layer tables** (`FeatureCollection`): only matching existing rows are updated; unmatched incoming features are not inserted. Every incoming GeoJSON feature must include a string or numeric `Feature.id` (missing IDs are rejected).
- **Plain CSV/JSON tables**: matching rows are replaced and unmatched incoming rows are inserted as new records.
:::

### Parameters

<ApiOnly mode="js">

| Option | Type | Description |
|---|---|---|
| [`tableName`](/api/autk-db/interfaces/UpdateTableParams#tablename) | `string` | Name of the existing table to modify. |
| [`data`](/api/autk-db/interfaces/UpdateTableParams#data) | `FeatureCollection \| Record<string, unknown>[]` | Replacement or update payload (GeoJSON for layers, plain objects for tabular tables). |
| [`strategy`](/api/autk-db/interfaces/UpdateTableParams#strategy) | `'replace' \| 'update'` | `'replace'` recreates the whole table; `'update'` matches rows by `idColumn`. |
| [`idColumn`](/api/autk-db/interfaces/UpdateTableParams#idcolumn) | `string` | Required when `strategy` is `'update'`. Column or `properties.<field>` path used to match rows. |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Type | Description |
|---|---|---|
| `type` | `'update'` | Source discriminator. |
| `dataRef` | `string` | Name of the existing table to modify. |
| `strategy` | `'replace' \| 'update'` | `'replace'` swaps every row; `'update'` matches rows by `idColumn`. |
| `geojsonObject` / `jsonObject` | `FeatureCollection` \| `Record[]` | Inline replacement or update payload (provide one). |
| `idColumn` | `string` | Required when `strategy` is `'update'`. Column name, `properties.<name>`, or feature ID (`geojson_id` / `id`). |
| `workspace` | `string` | Optional workspace name. |
| `after` | `'compute'` | Optional phase ordering after compute passes. |

</ApiOnly>

## Remove a table

Drop a table when it is no longer needed or to clear intermediate results from the active workspace. After removal, the table no longer appears in [Tables](./retrieving-data.md#tables) or [Vector layers](./retrieving-data.md#vector-layers).

<ClientOnly>
  <CodePlayground :code="removeLayerCode" :grammar-spec="removeLayerGrammar" out="console" :auto-run="false" />
</ClientOnly>

<ApiOnly mode="js">

| Method | Parameters | Returns |
|---|---|---|
| [`removeLayer(tableName)`](/api/autk-db/classes/AutkDb#removelayer) | `tableName: string` | `Promise<void>` |

</ApiOnly>

<ApiOnly mode="grammar">

| Option | Type | Description |
|---|---|---|
| `type` | `'drop'` | Source discriminator. |
| `dataRef` | `string` | Name of the table to drop. |
| `workspace` | `string` | Optional workspace name. |
| `after` | `'compute'` | Optional phase ordering after compute passes. |

</ApiOnly>

</div>
