# Pinned Autark 5.0.0-rc.1 site candidate

All six archives were built from committed upstream `main` at
`a69ae598ffd6e2abeeeb839eaa687bba946fbbf6`. Uncommitted upstream changes are excluded.
`manifest.json` records the source SHA and archive integrities. These are local
site artifacts, not a claim that an npm release or matching Git tag exists.

In an isolated checkout of that SHA, using the upstream Node/npm versions:

```sh
npm ci --ignore-scripts
npm run release:prepare -- 5.0.0-rc.1
npm ci --ignore-scripts
make build
npm run validate:packages
node .github/scripts/pack-packages.mjs <site>/vendor/autark-5.0.0-rc.1
```

`release:prepare` changes only version/dependency manifests and the lockfile in
that temporary checkout. The application/library source remains the recorded
commit. The archives are committed so a clean `npm ci` requires no sibling repo.

API references are generated from the same checkout with
`npm run doc -- --entryPoints src/index.ts --skipErrorChecking` in each of the five module directories,
then imported and polished with the site's `npm run api:polish`.

Grammar remains on its separately isolated 4.1.1 runtime: the published
`autk-grammar@5.6.0` does not support the new Autark APIs. Do not override its
internal dependencies to this candidate without an upstream Grammar migration.

Replace these file dependencies with exact published versions after the actual
coordinated release is approved and verified. Never rewrite a published RC.
