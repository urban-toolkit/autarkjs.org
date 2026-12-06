# Interface: AutkDbInitOptions

Defined in: [autk-db/src/interfaces.ts:23](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L23)

Optional browser DuckDB-Wasm asset resolution settings for `AutkDb.init()`.

Ignored in Node.js, which always loads DuckDB from the installed `@duckdb/duckdb-wasm` package.

## Properties

### assetBaseUrl?

> `optional` **assetBaseUrl?**: `string`

Defined in: [autk-db/src/interfaces.ts:28](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L28)

Directory URL where self-hosted DuckDB assets (`duckdb-mvp.wasm`, `duckdb-browser-mvp.worker.js`,
`duckdb-eh.wasm`, `duckdb-browser-eh.worker.js`) are served.

***

### duckdbBundles?

> `optional` **duckdbBundles?**: [`DuckDbBundles`](DuckDbBundles.md)

Defined in: [autk-db/src/interfaces.ts:32](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L32)

Explicit DuckDB-Wasm bundle map (takes precedence over `assetBaseUrl` and `useCdn`).

***

### useCdn?

> `optional` **useCdn?**: `boolean`

Defined in: [autk-db/src/interfaces.ts:38](https://github.com/urban-toolkit/autark/blob/27750076fdacf02151cc8eb27947717d54d32c59/autk-db/src/interfaces.ts#L38)

Explicitly opt in (`true`) or out (`false`) of loading DuckDB-Wasm assets from jsDelivr.
Defaults to sibling self-hosted assets on ordinary `http:`/`https:` hosts and only uses
jsDelivr automatically when loaded from known module-transform CDNs (such as `esm.sh`).
