# Site demo apps

Source and datasets are mirrored from committed Autark `main` at
`a69ae598ffd6e2abeeeb839eaa687bba946fbbf6`, matching the published 5.0.0-rc.1
packages. No uncommitted upstream changes are included. `vite.config.ts` adapts
the build for the site; app sources otherwise remain upstream copies except for
Niteroi stylesheet whitespace, removing Urbane's own masthead (the site wrapper
already provides navigation), and the app titles shown by the site. The manifest
records these site adaptations and verifies the mirrored source/data hash.

## Build

```sh
npm ci
npm run build
npm run test:packages
npm run test:usecases
npm run preview
```

No sibling checkout is required. `npm run dev` also builds these apps; after
editing their source, rerun `npm run usecases:build`.

Four apps are published under `guide/public/usecases/apps/` with navigation-only
VitePress wrappers:

- `/usecases/live/urbane.html` — Manhattan indicators, CSV imports, development
  scenarios, outward-view impact and road sky-exposure impact.
- `/usecases/live/shadows.html` — Chicago building shadows on road segments.
- `/usecases/live/heat.html` — the upstream Niteroi temperature-regression app;
  the public `heat` alias is preserved.
- `/usecases/live/provenance.html` — 24 linked charts, partial selection
  provenance, and a custom-chart/transform lab.

All are listed under **Examples → Demo Apps**. DuckDB worker/WASM files and local
datasets are copied during the build. Engine self-hosting does not make remote
spatial extensions or raster imagery available offline.

## Review

Use a WebGPU-capable browser on localhost or HTTPS. Initial OSM parsing and GPU
analysis can take several minutes. Check actual interactions, not only whether
bundles and datasets exist:

- Development Explorer (Urbane): indicator activation/weight/inversion, CSV import and coverage,
  neighborhood/building drill-down, proposal edits, both impact analyses,
  existing/proposed/difference views and result-driven highlights.
- Shadows/Heat: selection, brushing, month/year/thematic controls and numerical
  outputs after the topology-aware compute migration.
- Linked Views (Provenance): cross-chart partial selections, reducer/filter changes, and both
  custom-code labs.

The app READMEs document assumptions. Urbane's object metric measures sampled
object presence, not pixel coverage; its upward sky sample is not a validated
hemispherical sky-view factor. Do not silently promote these approximations to
stronger scientific claims.

Autark's MIT license and bundled asset notices apply. OpenStreetMap data is
© OpenStreetMap contributors under the ODbL. Provenance's Inter font includes its
SIL Open Font License in the source tree.

## Release gate

Builds, commits and pushes do not authorize deployment. Keep the work on
`release/v5.0.0`; do not merge to `main` or trigger deployment without explicit
user approval.
