# pyautark Documentation Test Notebooks

Notebooks for verifying the exact Python examples published in `guide/pyautark/`:

- [`test_all_examples.ipynb`](test_all_examples.ipynb) — extracts and executes the ` ```python ` blocks directly from `guide/pyautark/examples/*.md`, validates each spec against the UrbanSpec JSON Schema (`spec.validate()`), and renders it with `pyautark`.
- [`test_guide_snippets.ipynb`](test_guide_snippets.ipynb) — runs the Quick Start and feature snippets from `guide/pyautark/index.md` against `guide/public/data/`.

## Running locally

Start JupyterLab from the repository root (so `/files/guide/public/data/...` resolves):

```bash
pip install "pyautark[widget,validation]" jupyterlab
jupyter lab
```

Then open `pyautark/test_all_examples.ipynb` or `pyautark/test_guide_snippets.ipynb`.
