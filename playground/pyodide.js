/**
 * Lazy-loaded Pyodide runner for executing `pyautark` Python code in the browser
 * on static hosts (e.g. GitHub Pages) and returning the serialized UrbanSpec dict
 * for `AutkGrammar` to render via WebGPU + DuckDB-WASM.
 */

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/'
const PYODIDE_MODULE_URL = `${PYODIDE_INDEX_URL}pyodide.mjs`
const PYAUTARK_BUNDLE_URL = '/assets/pyautark-bundle.json'

let pyodidePromise = null

const HARNESS_PYTHON = `
import io
import json
import sys
from contextlib import redirect_stdout
import pyautark as _ak

def _run_pyautark_playground(source: str) -> str:
    captured = []
    orig_widget = getattr(_ak.Spec, "widget", None)
    orig_window = getattr(_ak.Spec, "window", None)
    orig_save_html = getattr(_ak.Spec, "save_html", None)
    orig_save_json = getattr(_ak.Spec, "save_json", None)

    def _capture(self, *args, **kwargs):
        captured.append(self)
        return self

    _ak.Spec.widget = _capture
    _ak.Spec.window = _capture
    _ak.Spec.save_html = lambda self, *a, **kw: None
    _ak.Spec.save_json = lambda self, *a, **kw: None

    buf = io.StringIO()
    ns = {"__name__": "__playground__"}
    try:
        with redirect_stdout(buf):
            exec(compile(source, "<playground.py>", "exec"), ns)
        spec_obj = captured[-1] if captured else None
        if spec_obj is None:
            cand = ns.get("spec")
            if isinstance(cand, _ak.Spec):
                spec_obj = cand
        if spec_obj is None:
            for val in reversed(list(ns.values())):
                if isinstance(val, _ak.Spec):
                    spec_obj = val
                    break
        spec_dict = spec_obj.to_dict() if spec_obj is not None else None
        return json.dumps({"spec": spec_dict, "stdout": buf.getvalue()})
    finally:
        if orig_widget is not None:
            _ak.Spec.widget = orig_widget
        if orig_window is not None:
            _ak.Spec.window = orig_window
        if orig_save_html is not None:
            _ak.Spec.save_html = orig_save_html
        if orig_save_json is not None:
            _ak.Spec.save_json = orig_save_json
`

async function initPyodide(onStatus) {
  onStatus?.('Loading Python runtime (Pyodide)…')
  const [{ loadPyodide }, bundleResponse] = await Promise.all([
    import(/* @vite-ignore */ PYODIDE_MODULE_URL),
    fetch(PYAUTARK_BUNDLE_URL),
  ])
  if (!bundleResponse.ok) {
    throw new Error(`Failed to fetch pyautark bundle (${bundleResponse.status}).`)
  }
  const bundle = await bundleResponse.json()
  const pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL })

  onStatus?.('Mounting pyautark modules…')
  const pkgDir = '/home/pyodide/pyautark'
  pyodide.FS.mkdirTree(pkgDir)
  for (const [filename, content] of Object.entries(bundle.files)) {
    pyodide.FS.writeFile(`${pkgDir}/${filename}`, content, { encoding: 'utf8' })
  }
  await pyodide.runPythonAsync(`
import sys
if '/home/pyodide' not in sys.path:
    sys.path.insert(0, '/home/pyodide')
${HARNESS_PYTHON}
`)
  return pyodide
}

/**
 * Execute a `pyautark` Python snippet in Pyodide and return `{ spec, stdout }`.
 * @param {string} source
 * @param {(message: string) => void} [onStatus]
 * @returns {Promise<{ spec: Record<string, unknown> | null, stdout: string }>}
 */
export async function runPyautarkSource(source, onStatus) {
  if (!pyodidePromise) {
    pyodidePromise = initPyodide(onStatus).catch((err) => {
      pyodidePromise = null
      throw err
    })
  }
  const pyodide = await pyodidePromise
  onStatus?.('Running Python…')
  pyodide.globals.set('__playground_source__', source)
  try {
    const raw = await pyodide.runPythonAsync('_run_pyautark_playground(__playground_source__)')
    return JSON.parse(raw)
  } finally {
    pyodide.globals.delete('__playground_source__')
  }
}
