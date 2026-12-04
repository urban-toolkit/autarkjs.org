---
package: autk-db
title: Overview
---

<script setup>
const introCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

console.log(db.getTablesMetadata())
`

const workflowCode = `
import { AutkDb } from "@urban-toolkit/autk-db";

const db = new AutkDb();
await db.init();

await db.loadGeojson({
    geojsonFileUrl: '/data/mnt_neighs.geojson',
    outputTableName: 'neighborhoods'
});

await db.rawQuery({
  query: "SELECT * FROM neighborhoods LIMIT 10",
  output: {
    type: "CREATE_TABLE",
    tableName: "first10Neigs",
    tableType: "polygons"
  },
});

const geojson = await db.getLayer('first10Neigs');
console.log(geojson)
`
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

<h1 id="autk-db" class="package-title">autk-db <a class="pkg-badge" href="https://www.npmjs.com/package/@urban-toolkit/autk-db"><img alt="autk-db npm version" src="https://img.shields.io/npm/v/@urban-toolkit/autk-db/next?label=npm&color=f59e0b&logo=npm&labelColor=111827"></a></h1>

`autk-db` is a browser-native spatial database powered by [DuckDB](https://duckdb.org/docs/current/clients/wasm/overview). It lets you load, query, and transform urban data entirely on the browser.

**Key capabilities:**

- Load [OpenStreetMap](https://www.openstreetmap.org/) from the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) or a local `.pbf` extract, plus **GeoJSON**, **CSV**, **JSON** (coordinates or WKT), and **GeoTIFF** imagery, including color-coded rasters.
- Keep each project in its own **workspace**, with its own coordinate system and precision grid, and reproject incoming data on load.
- Query and combine tables with **DuckDB SQL**: spatial joins, distance predicates, aggregation, and joins against compact rasters.
- Export any table as GeoJSON for `autk-map`, `autk-plot`, `autk-compute`, or another tool.

## Package installation

To install `autk-db`, use its [npm package](https://www.npmjs.com/package/@urban-toolkit/autk-db):

```bash
npm install @urban-toolkit/autk-db@5.0.0-rc.3
```

You can also have access to the library by installing the complete Autark package.

```bash
npm install @urban-toolkit/autk@5.0.0-rc.3
```

## Initialization

The entry point of `autk-db` is the `AutkDb` class. To use it, you must create a database instance and await `init()` seting up DuckDB and loading its official spatial extension.


<ClientOnly>
  <CodePlayground :code="introCode" out="console" :auto-run="true" />
</ClientOnly>


## Browser assets and cleanup

On ordinary HTTP/HTTPS hosts, `init()` loads DuckDB worker and WASM files beside the DB browser bundle. Copy the four runtime files from the installed package's `dist/` into that served directory, or specify their location:

```ts
await db.init({ assetBaseUrl: '/assets/duckdb/' })
// Alternatively provide duckdbBundles, or explicitly opt into jsDelivr:
// await db.init({ useCdn: true })
```

`duckdbBundles` takes precedence over `assetBaseUrl` and `useCdn`. Known module-transform CDNs can select jsDelivr automatically; Node loads its installed DuckDB package and ignores these browser options. Self-hosting the engine does not guarantee offline spatial-extension downloads. If your Vite app excludes `@urban-toolkit/autk-db` from dependency pre-bundling, add `'@urban-toolkit/autk-db > @turf/turf'` to `optimizeDeps.include` so Vite pre-bundles its CommonJS transitive dependencies in dev mode.

Initialization is idempotent, concurrent calls share initialization, and failed initialization releases its worker. When finished, call `await db.destroy()` to close its connection, terminate its worker, and release instance-owned raster data. A destroyed instance can be initialized again as a fresh database. The site's playgrounds perform disposal on rerun/navigation; keep that ownership explicit in your own application.

See [`AutkDbInitOptions`](/api/autk-db/interfaces/AutkDbInitOptions) and [Named selections and SQL](./named-selections) for interactive region queries.

## Basic workflow

Most `autk-db` workflows follow a simple three-step pattern. First, you load one or more datasets into DuckDB tables. Then you use `autk-db` methods to inspect, filter, join, or transform those tables. Finally, you bring the result back into JavaScript as GeoJSON, so use it in `autk-map`, `autk-plot`, `autk-compute` or any other software:

1. **Load data** into named DuckDB tables.
2. **Query, analyze, or transform** those tables inside DuckDB.
3. **Retrieve the result** back into JavaScript when needed.

<ClientOnly>
  <CodePlayground :code="workflowCode" out="console" :auto-run="true" />
</ClientOnly>

</div>