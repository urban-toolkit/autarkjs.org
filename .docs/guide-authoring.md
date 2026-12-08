# User Guide Authoring Guidelines

All pages under `guide/introduction.md` and `guide/autk-{db,map,compute,plot}/` follow a unified, concept-first design that serves **`autark`**, **`autk-grammar`**, and **`pyautark`** side by side.

---

## 1. Library Names & Global Interface Switcher

- Always use the exact library names: **`autark`**, **`autk-grammar`**, and **`pyautark`** (never `JavaScript`, `Grammar`, or `Python (pyautark)`).
- Every unified page automatically mounts `<PageApiSwitcher />` above `<GuideEyebrow />` via `guide/.vitepress/theme/index.ts`.
- Package overview pages (`autk-{db,map,compute,plot}/index.md`) use `<PackageBadge pkg="autk-*" />` so the npm/PyPI badge updates automatically when the user switches tabs.

---

## 2. Theme Components

### `<ApiTabs>` (static code comparisons)
- **Code only**: never place explanatory prose inside `<ApiTabs>` slots. Put prose above or below the block (using `<ApiOnly>` if it applies to only one library).
- Has no per-block tab bar (switching happens solely through the top-of-page `<PageApiSwitcher />`). Renders only when a slot exists for the currently selected library.

### `<ApiOnly>` (library-specific prose and parameter tables)
- Accepts a single mode (`mode="js"`, `mode="grammar"`, `mode="python"`) or an array (`:mode="['js', 'grammar']"`).
- Use `<ApiOnly>` for:
  - One-paragraph API summaries introducing exact function/class/field names.
  - Per-library **Parameters** tables listing only the options that actually exist in that library.
  - `:::info <lib> support` callouts explaining features not yet exposed in a given library.

### `<CodePlayground>` (live runnable examples)
- **Never auto-run**: always set `:auto-run="false"` (auto-run is also globally disabled in `CodePlayground.vue`).
- Has no per-playground tab bar on unified pages; switching happens solely through the top-of-page `<PageApiSwitcher />`.
- Renders only when the selected library has a matching prop (`:code` for `autark`, `:grammar-spec` for `autk-grammar`, `:python-code` for `pyautark`). When a feature is unavailable in a library, pair the playground with an `<ApiOnly>` `:::info <lib> support` note explaining the current status.

---

## 3. Console Output & Visual Parity

- **Identical console output across all 3 libraries**:
  - For spatial layers (`out="console"`), `autark` code must log every table in the same format that `CodePlayground.vue`'s `logGrammarTables()` produces for `autk-grammar` and `pyautark`:
    ```js
    for (const name of ['tableA', 'tableB']) {
      const table = await db.getLayer(name);
      console.log(name + ': ' + table.features.length + ' features');
      console.log(table.features.slice(0, 3).map((f) => f.properties));
    }
    ```
  - For raster tables, use `await db.getRaster(name)` with the same `name + ': ' + table.features.length + ' features'` + first 3 properties format.
  - For plain non-spatial tables (e.g. JSON without geometry columns), use `const rows = await db.getTable(name)` and log:
    ```js
    console.log(name + ': ' + rows.length + ' rows');
    console.log(rows.slice(0, 3));
    ```
- **Matching map framing**: `autk-grammar` and `pyautark` do not call `map.fitBounds()` by default. Keep `autark` map examples at the matching default camera unless all three explicitly configure camera bounds.
- **Data files over inline objects**: prefer real static files in `guide/public/data/` over inline JS/JSON/Python data arrays. If an example needs a dataset that does not exist yet (such as projected WKT CSV), add a small, realistic file under `guide/public/data/`.
- **OpenStreetMap examples**: always use static `.osm.pbf` extracts (`/data/lower_mnt.osm.pbf`) in playgrounds, not live Overpass API requests (public Overpass rate limits are too low for reliable docs examples).

---

## 4. Parameter & Schema Accuracy

Never guess parameter names or assume all three libraries share the same options. Always verify against the pinned sources in this repo before writing parameter tables or snippets:

1. **`autark`**: TypeDoc pages in `guide/api/autk-*/`.
2. **`autk-grammar`**: JSON Schema at `guide/public/schema/autk-grammar/v1.json` (and runtime checks in `node_modules/@urban-toolkit/autk-grammar/`).
3. **`pyautark`**: Pure-Python source bundle at `guide/public/assets/pyautark-bundle.json`.

Common cross-library differences to watch for:
- **CRS option placement**: `autark` uses top-level `sourceCrs`; `autk-grammar` uses `coordinateFormat` (top-level on GeoJSON/GeoTIFF, inside `autoLoadLayers` on OSM, inside `geometryColumns` on JSON/CSV); `pyautark` uses `coordinate_format` (on `ak.GeoJSON`, `ak.GeoTIFF`, `ak.latlng()`, `ak.wkt()`).
- **OSM named areas in `pyautark`**: `ak.OSM` requires `area` or `bbox`; `geocode_area` defaults to `area`, and `areas` defaults to `[area]`.
- **Table/source references**: `autark` uses `tableRootName`/`tableJoinName`; `autk-grammar` uses `dataRef`/`joinDataRef`; `pyautark` uses `root`/`join` or `source`.
- **Python installation**: always lead with `pip install pyautark` (mentioning optional `[widget]`, `[validation]`, `[desktop]` extras separately).
- **Python playground ending**: end every `pyautark` playground with `spec.widget()` (for `out="console"`, `CodePlayground.vue` strips view fields before executing `AutkGrammar` so DuckDB loads tables cleanly without requiring a canvas).

---

## 5. Prose & Layout Style

- **Concept-first**: explain the urban/spatial concept neutrally before diving into library-specific syntax.
- **No mixed inline syntax**: never combine library-specific parameter names with slashes (e.g. `` `useCentroid: true` / `use_centroid=True` ``). Use `<ApiOnly>` so each selected tab shows only its own syntax.
- **Avoid stacked callouts**: never place two callout boxes (`:::warning`, `:::tip`, `:::info`, `:::danger`) back-to-back. Keep at most one callout per subsection, and use plain prose unless a point genuinely needs visual emphasis.
- **Callout box criteria**:
  | Color | Container | When to use |
  |---|---|---|
  | **Red** | `:::danger` | Breaking requirements or traps that will fail, corrupt data, or silently mis-clip layers if ignored. |
  | **Yellow** | `:::warning` | Caveats, constraints, or non-obvious behaviors that affect results. |
  | **Blue / Brand** | `:::tip` | Optional recommendations, performance advice, or interactive suggestions. |
  | **Gray** | `:::info` | Neutral background context and `<lib> support` notices for features not yet available in `autk-grammar` or `pyautark`. |
- **Clean punctuation**: avoid em-dashes (`—`) and prose colons (`:`) where plain sentences read better.
- **Concise tables**: prefer standard Markdown tables inside `<ApiOnly>` blocks over raw HTML `<table>` markup so parameter lists stay readable and easy to maintain.
