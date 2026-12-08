// Turns every <figure class="example"> into an editable, runnable cell.
// Supports three synchronized library modes controlled by the page switcher:
//   - "js"      (autark JavaScript, shared notebook `ctx`)
//   - "grammar" (autk-grammar UrbanSpec, standalone declarative spec)
//   - "python"  (pyautark Python via Pyodide -> AutkGrammar)
import * as d3 from "d3";
import * as autk from "@urban-toolkit/autk";
import * as GeoTIFF from "geotiff";
import {mountPlaygroundEditor, highlightStatic} from "../playground/editor.js";
import {captureConsole, executeSource, formatValue} from "../playground/runtime.js";
import {renderTextOutput} from "../playground/output.js";
import {PlaygroundResources} from "../playground/resources.js";
import {withFallback as withOverpassFallback} from "./overpass-fallback.js";

// Serialize execution even across chapter navigation; Overpass temporarily wraps fetch.
let queue = Promise.resolve();
let grammarModulePromise;
let pyodideModulePromise;

function getGrammarModule() {
  if (!grammarModulePromise) grammarModulePromise = import("@urban-toolkit/autk-grammar");
  return grammarModulePromise;
}

function getPyodideModule() {
  if (!pyodideModulePromise) pyodideModulePromise = import("../playground/pyodide.js");
  return pyodideModulePromise;
}

function dedent(text) {
  const lines = text.replace(/^\n+/, "").replace(/\s+$/, "").split("\n");
  const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  return lines.map(l => l.slice(indent)).join("\n");
}

// ---------- rendering values ----------
function note(text) { const p = document.createElement("p"); p.className = "status"; p.textContent = text; return p; }
function pre(cls, text) { const p = document.createElement("pre"); p.className = cls; p.textContent = text; return p; }

function trim(v, depth = 0) {
  if (Array.isArray(v)) {
    const head = v.slice(0, 8).map(x => trim(x, depth + 1));
    return v.length > 8 ? [...head, `… ${v.length - 8} more`] : head;
  }
  if (v && typeof v === "object" && !ArrayBuffer.isView(v) && !(v instanceof Map) && !(v instanceof Set) && !(v instanceof ArrayBuffer)) {
    const o = {};
    for (const [k, x] of Object.entries(v)) o[k] = depth > 6 ? "…" : trim(x, depth + 1);
    return o;
  }
  return v;
}

export function render(v) {
  if (v instanceof Node) return v;
  if (v === undefined) return null;
  const output = renderTextOutput(formatValue(trim(v)));
  output.classList.add("val");
  return output;
}

export function table(rows, {limit = 50} = {}) {
  const wrap = document.createElement("div");
  const cols = [...new Set(rows.slice(0, 200).flatMap(r => Object.keys(r)))];
  const cell = x => x == null ? "" : typeof x === "object" ? JSON.stringify(x) : typeof x === "number" ? +x.toPrecision(8) : x;
  const t = document.createElement("table");
  t.innerHTML = `<thead><tr>${cols.map(() => `<th></th>`).join("")}</tr></thead><tbody></tbody>`;
  t.querySelectorAll("th").forEach((th, i) => (th.textContent = cols[i]));
  const body = t.querySelector("tbody");
  for (const r of rows.slice(0, limit)) {
    const tr = body.insertRow();
    for (const c of cols) tr.insertCell().textContent = cell(r[c]);
  }
  wrap.append(t);
  if (rows.length > limit) { const m = document.createElement("p"); m.className = "more"; m.textContent = `Showing ${limit} of ${rows.length} rows.`; wrap.append(m); }
  return wrap;
}

export function xmlView(xml) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const line = (node, close) => {
    const l = el("span", "xml-line");
    l.append(el("span", "xml-tag", `<${close ? "/" : ""}${node.nodeName}`));
    if (!close) for (const a of node.attributes) {
      const s = el("span", "xml-attr", ` ${a.name}="`); s.append(el("span", "xml-value", a.value), document.createTextNode('"')); l.append(s);
    }
    return l;
  };
  const view = node => {
    if (node.nodeType === Node.TEXT_NODE) { const v = node.textContent.trim(); return v ? el("div", "xml-text", v) : null; }
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    const kids = [...node.childNodes].map(view).filter(Boolean);
    if (!kids.length) { const d = el("div", "xml-line"); d.append(line(node)); d.lastChild.append(el("span", "xml-tag", " />")); return d; }
    const d = el("details", "xml-node"); d.open = true;
    const sum = el("summary", "xml-line"); const head = line(node); head.append(el("span", "xml-tag", ">")); sum.append(head);
    const box = el("div", "xml-children"); box.append(...kids);
    const end = el("div", "xml-line"); const tail = line(node, true); tail.append(el("span", "xml-tag", ">")); end.append(tail);
    d.append(sum, box, end); return d;
  };
  const root = el("div", "xml"); root.append(view(xml.documentElement)); return root;
}

// ---------- autk-grammar / pyautark cell execution ----------
async function logGrammarTables(grammar, show) {
  const db = grammar.db;
  const workspaces = db && typeof db.getWorkspaces === "function" ? db.getWorkspaces() : [];
  if (workspaces.length > 1 && typeof db.setWorkspace === "function") {
    for (const ws of workspaces) {
      await db.setWorkspace(ws);
      const layers = typeof db.getLayersMetadata === "function" ? db.getLayersMetadata() : [];
      const tables = typeof db.getTablesMetadata === "function" ? db.getTablesMetadata() : [];
      const seen = new Set();
      for (const {name} of layers) {
        seen.add(name);
        const fc = await db.getLayer(name);
        show(`[${ws}] ${name}: ${fc.features.length} features`);
        show(fc.features.slice(0, 3).map(f => f.properties));
      }
      for (const {name} of tables) {
        if (seen.has(name)) continue;
        const rows = await db.getTable(name);
        show(`[${ws}] ${name}: ${rows.length} rows`);
        show(rows.slice(0, 3));
      }
    }
    return;
  }

  const logged = new Set();
  for (const [name, load] of Object.entries(grammar.data ?? {})) {
    logged.add(name);
    const t = await load;
    if (t && Array.isArray(t.features)) {
      show(`${name}: ${t.features.length} features`);
      show(t.features.slice(0, 3).map(f => f.properties));
    } else if (Array.isArray(t)) {
      show(`${name}: ${t.length} rows`);
      show(t.slice(0, 3));
    } else {
      show(`${name}: loaded`);
    }
  }
  if (db && typeof db.getTablesMetadata === "function" && typeof db.getTable === "function") {
    for (const {name} of db.getTablesMetadata()) {
      if (logged.has(name)) continue;
      logged.add(name);
      const rows = await db.getTable(name);
      show(`${name}: ${rows.length} rows`);
      show(rows.slice(0, 3));
    }
  }
}

async function runGrammarSpec(spec, {visualEl, consoleEl, show, grammars, dataUrl, prefix}) {
  const {AutkGrammar, arrangeViews} = await getGrammarModule();
  const hasViews = Boolean(spec.map || spec.plot);
  let targets;
  if (hasViews) {
    const layout = arrangeViews(spec);
    const grid = document.createElement("div");
    Object.assign(grid.style, {
      display: "grid",
      gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))`,
      gap: `${layout.gap}px`,
      width: "100%",
    });
    const ids = {map: [], plot: []};
    for (const pane of layout.panes) {
      const id = `${prefix}-${pane.kind}-${pane.index}`;
      ids[pane.kind][pane.index] = id;
      const isMap = pane.kind === "map";
      const cell = document.createElement("div");
      Object.assign(cell.style, {
        position: "relative",
        minWidth: "0",
        gridRow: `${pane.row + 1}`,
        gridColumn: `${pane.column + 1}`,
        ...(isMap
          ? {height: "440px", overflow: "hidden", background: "var(--vp-c-bg-soft)"}
          : {overflow: "auto", padding: "12px", background: "var(--vp-c-bg)"}),
      });
      const el = document.createElement(isMap ? "canvas" : "div");
      el.id = id;
      Object.assign(el.style, {display: "block", width: "100%", ...(isMap && {height: "100%"})});
      cell.append(el);
      grid.append(cell);
    }
    visualEl.append(grid);
    targets = {
      ...(ids.map.length > 0 && {map: ids.map}),
      ...(ids.plot.length > 0 && {plot: ids.plot}),
    };
  }
  const grammar = new AutkGrammar(targets);
  grammars.push(grammar);
  await withOverpassFallback(() => grammar.run(spec), {
    note: m => consoleEl.append(note(m)),
    recordings: dataUrl("osm/manifest.json"),
  });
  if (!hasViews) {
    await logGrammarTables(grammar, show);
  }
}

// ---------- cells ----------
function setup(figure, index, notebook) {
  const {cells, ctx, page, dataUrl} = notebook;
  const scripts = [...figure.querySelectorAll("script[type='text/plain']")];
  const sources = {
    js: scripts.find(s => !s.dataset.api || s.dataset.api === "js")?.textContent,
    grammar: scripts.find(s => s.dataset.api === "grammar")?.textContent,
    python: scripts.find(s => s.dataset.api === "python")?.textContent,
  };
  for (const key of Object.keys(sources)) {
    if (sources[key] !== undefined) sources[key] = dedent(sources[key]);
  }
  const consoleOnly = figure.dataset.out === "console";
  const title = figure.dataset.title || `Example ${index + 1}`;
  const needs = figure.dataset.needs ? `<span class="needs">needs: ${figure.dataset.needs}</span>` : "";
  const prefix = `tut-${Math.random().toString(36).slice(2, 8)}-${index}`;

  figure.classList.add("playground-card");
  figure.innerHTML = `
    <figcaption class="playground-card__caption"><span class="cell-title">${title}</span><span class="playground-card__meta mode"></span></figcaption>
    <div class="editor"></div>
    <div class="playground-card__output playground-card__output--stacked out" tabindex="0" role="region" aria-label="Playground output" aria-live="polite" hidden>
      <section class="notebook-visual-area playground-card__area" aria-label="Visual output">
        <div class="playground-card__area-label notebook-visual-label">Result</div>
        <div class="notebook-visual-output playground-card__visual"></div>
      </section>
      <section class="notebook-console-area playground-card__area" aria-label="Console output">
        <div class="playground-card__area-label">Console</div>
        <div class="notebook-console-output playground-card__console"></div>
      </section>
    </div>
    <div class="playground-card__state state" role="status"><span class="playground-card__placeholder">Run this example to see the result.</span></div>`;

  const modeMetaEl = figure.querySelector(".mode");
  const editorHost = figure.querySelector(".editor");
  const outEl = figure.querySelector(".out");
  const visualEl = figure.querySelector(".notebook-visual-output");
  const consoleEl = figure.querySelector(".notebook-console-output");
  const visualLabel = figure.querySelector(".notebook-visual-label");
  const state = figure.querySelector(".state");

  let disposed = false;
  let currentMode = null;
  let editor = null;
  const resources = new PlaygroundResources();
  let grammars = [];

  const destroyGrammars = () => {
    const last = grammars;
    grammars = [];
    for (const g of last) g.destroy();
  };

  const cellAutk = {
    ...autk,
    db: {...autk.db, AutkDb: resources.track(autk.db.AutkDb)},
    map: {...autk.map, AutkMap: resources.track(autk.map.AutkMap)},
    plot: {...autk.plot, AutkPlot: resources.track(autk.plot.AutkPlot)},
  };

  const exec = async () => {
    if (disposed || !editor || !currentMode) return;
    editor.setBusy(true);
    outEl.hidden = false;
    visualEl.replaceChildren();
    consoleEl.replaceChildren();
    outEl.scrollTo(0, 0);
    state.className = "playground-card__state state run";
    state.textContent = "Running…";
    const show = v => { const n = render(v); if (n) (v instanceof Node ? visualEl : consoleEl).append(n); };
    const t0 = performance.now();
    try {
      await resources.dispose();
      destroyGrammars();
      const source = editor.getSources()[0];
      if (currentMode === "grammar") {
        const spec = Function("dataUrl", `"use strict"; return (${source});`)(dataUrl);
        await runGrammarSpec(spec, {visualEl, consoleEl, show, grammars, dataUrl, prefix});
      } else if (currentMode === "python") {
        const {runPyautarkSource} = await getPyodideModule();
        const {spec, stdout} = await runPyautarkSource(source, msg => { state.textContent = msg; });
        if (stdout && stdout.trim()) show(stdout.trim());
        if (spec) {
          if (consoleOnly) {
            delete spec.map;
            delete spec.plot;
            delete spec.links;
            delete spec.layout;
          }
          state.textContent = "Running spec…";
          await runGrammarSpec(spec, {visualEl, consoleEl, show, grammars, dataUrl, prefix});
        }
      } else {
        const result = await executeSource(source, {
          ctx, out: visualEl, show, table: rows => consoleEl.append(table(rows)), xmlView,
          withFallback: fn => withOverpassFallback(fn, {
            note: m => consoleEl.append(note(m)), recordings: dataUrl("osm/manifest.json"),
          }), d3, autk: cellAutk, GeoTIFF, dataUrl,
          console: captureConsole(show, () => consoleEl.replaceChildren()),
        });
        show(result);
      }
      state.className = "playground-card__state state ok";
      state.textContent = `Done in ${((performance.now() - t0) / 1000).toFixed(1)} s`;
      return true;
    } catch (e) {
      consoleEl.append(pre("err", e && e.stack ? `${e.name}: ${e.message}` : String(e)));
      console.error(e);
      state.className = "playground-card__state state error";
      state.textContent = "Run failed";
      return false;
    } finally {
      visualLabel.textContent = visualEl.querySelector("canvas") ? "Map" : visualEl.querySelector("svg") ? "Plot" : "Result";
      if (!disposed && editor) editor.setBusy(false);
      else {
        destroyGrammars();
        await resources.dispose();
      }
    }
  };

  const run = () => (queue = queue.then(exec));

  const setMode = mode => {
    if (disposed) return;
    const code = sources[mode];
    if (code === undefined) {
      currentMode = null;
      figure.hidden = true;
      editor?.destroy();
      editor = null;
      destroyGrammars();
      void resources.dispose().catch(console.error);
      return;
    }
    if (currentMode === mode && editor) return;
    currentMode = mode;
    figure.hidden = false;
    editor?.destroy();
    editor = null;
    destroyGrammars();
    void resources.dispose().catch(console.error);
    visualEl.replaceChildren();
    consoleEl.replaceChildren();
    outEl.hidden = true;
    state.className = "playground-card__state state";
    state.innerHTML = `<span class="playground-card__placeholder">Run this example to see the result.</span>`;

    const fileLabel = mode === "grammar" ? "spec.ts" : mode === "python" ? "example.py" : "example.js";
    modeMetaEl.innerHTML = mode === "grammar"
      ? "autk-grammar"
      : mode === "python"
        ? "pyautark · Pyodide"
        : `JavaScript · ${needs || "standalone"}`;

    const storageKey = mode === "js"
      ? `autark-tutorial:${page}:${title}`
      : `autark-tutorial:${page}:${title}:${mode}`;

    editor = mountPlaygroundEditor(editorHost, {
      files: [{label: fileLabel, code}],
      title,
      storageKey,
      onRun: run,
      onRunAll: mode === "js" && index > 0 ? () => {
        for (let i = 0; i <= index; i++) cells[i].enqueue();
      } : undefined,
    });
  };

  cells.push({
    enqueue: run,
    setMode,
    dispose() {
      disposed = true;
      editor?.destroy();
      editor = null;
      destroyGrammars();
      void resources.dispose().catch(console.error);
    },
  });
}

function applyApiVisibility(root, mode) {
  root.querySelectorAll("[data-api]").forEach(el => {
    if (el.tagName === "SCRIPT") return;
    const allowed = el.dataset.api.trim().split(/\s+/);
    el.hidden = !allowed.includes(mode);
  });
}

export function mountNotebook(root, page, assets = location.href, initialMode = "js") {
  const cells = [];
  const notebook = {cells, ctx: {}, page, dataUrl: name => new URL(`data/${name}`, assets).href};
  root.querySelectorAll("figure.example").forEach((figure, index) => setup(figure, index, notebook));
  root.querySelectorAll("pre > code").forEach(code => code.replaceChildren(highlightStatic(code.textContent)));

  const setMode = mode => {
    applyApiVisibility(root, mode);
    cells.forEach(cell => cell.setMode(mode));
  };
  setMode(initialMode);

  const dispose = () => cells.forEach(cell => cell.dispose());
  dispose.setMode = setMode;
  return dispose;
}
