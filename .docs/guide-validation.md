# User Guide Validation Checklist

Run through these checks after authoring or updating any unified guide page (`guide/introduction.md` or `guide/autk-{db,map,compute,plot}/*.md`).

---

## 1. Verify Parameters Against Pinned Sources

### Inspect `autk-grammar` JSON Schema
```bash
python3 -c "
import json
with open('guide/public/schema/autk-grammar/v1.json') as f:
    defs = json.load(f)['definitions']
for k in sorted(defs):
    print(k)
"
```

### Inspect `pyautark` Bundle Sources
```bash
python3 -c "
import json
with open('guide/public/assets/pyautark-bundle.json') as f:
    files = json.load(f)['files']
print(sorted(files.keys()))
"
```

Confirm every documented option name, type, and limitation matches the pinned package versions (`autk-*@5.0.0`, `autk-grammar@5.7.0`, `pyautark@0.2.0`).

---

## 2. Validate All `pyautark` Playground Snippets

Execute every `const *Python = \`...\`` snippet in the modified page (or across all guide pages) and call `spec.validate()` against the UrbanSpec JSON Schema.

Using a Python environment with `pyautark[widget,validation]` installed:

```bash
python3 -c "
import glob, re, pyautark as ak

files = ['guide/introduction.md'] + sorted(glob.glob('guide/autk-*/*.md'))
failed = 0
total = 0
for path in files:
    src = open(path).read()
    blocks = re.findall(r'const (\w+Python) = \`([\s\S]*?)\`', src)
    for name, code in blocks:
        total += 1
        try:
            ns = {}
            exec(code, ns)
            ns['spec'].validate()
        except Exception as e:
            failed += 1
            print(f'FAIL {path}::{name}: {e}')
print(f'Validated {total} pyautark snippets ({failed} failed)')
assert failed == 0
"
```

---

## 3. Build & Live Preview Check

1. Build the VitePress docs:
   ```bash
   npx vitepress build guide
   ```
2. Start (or refresh) the preview server:
   ```bash
   npx vitepress preview guide --port 4173
   ```
3. Open the modified page in a browser and check all three tabs (`autark`, `autk-grammar`, `pyautark`):
   - **Switcher & badges**: top-of-page switcher updates all `<ApiOnly>`, `<ApiTabs>`, `<CodePlayground>`, and `<PackageBadge>` instances without jumping the scroll position.
   - **Unavailable features**: missing library tabs stay visible, disabled, and labeled `<lib> (soon)`, with a clear `:::info <lib> support` callout where appropriate.
   - **Playground execution**: click **Run** on every playground in every enabled tab:
     - Zero console errors or uncaught rejections.
     - Identical console output format and values across `autark`, `autk-grammar`, and `pyautark`.
     - Map/plot playgrounds render cleanly with matching framing.
   - **Visual scan**: no consecutive/stacked callout boxes, no broken links, no prose inside `<ApiTabs>`, and no leftover JS-only parameter names when viewing `autk-grammar` or `pyautark`.

---

## 4. Full Site Verification (Before Committing)

Before committing or opening a PR, run the full build and site test suite:

```bash
npm run build
npm run test:packages
npm run test:api
npm run test:gallery
npm run test:tutorial
npm run test:usecases
npm run test:runtime
```

All suites must pass with zero failures.
