<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useData } from 'vitepress'
import { API_MODES, isUnifiedApiPage, useApiMode, type ApiMode } from '../composables/useApiMode'
import { captureConsole, executeSource, formatValue } from '../../../../playground/runtime.js'
import type { mountPlaygroundEditor } from '../../../../playground/editor.js'
import { renderTextOutput } from '../../../../playground/output.js'
import { PlaygroundResources } from '../../../../playground/resources.js'
import '../../../../playground/card.css'
import '../../../../playground/editor.css'
import '../../../../playground/output.css'

type PlaygroundFile = {
  label: string
  code: string
}

type PlaygroundMount = {
  name: string
  height?: number
  /** Optional DOM id, for libraries that look up their targets by id. */
  id?: string
  /** Element to create. Defaults to 'div'. */
  kind?: 'div' | 'canvas'
}

const props = withDefaults(defineProps<{
  /** Executable JavaScript, displayed with TypeScript highlighting. */
  code?: string
  /** Optional tabbed source files shown in the editor and concatenated for execution. */
  files?: PlaygroundFile[]
  /** Optional named DOM mounts exposed to user code. */
  mounts?: PlaygroundMount[]
  /** Which output panels to show. Run errors always appear in Console. Defaults to 'both'. */
  out?: 'dom' | 'console' | 'both'
  /** Run the example automatically after the editor is ready. */
  autoRun?: boolean
  /** Optional fixed canvas height in pixels. */
  canvasHeight?: number
  /** Whether to render the default map canvas. Defaults to true. */
  renderCanvas?: boolean
  /** Optional DOM id for the default map canvas. */
  canvasId?: string
  /** Also expose the autk-grammar exports (AutkGrammar, ...) to user code. */
  grammar?: boolean
  /** An autk-grammar spec (object literal) to show and run instead of `code`. */
  spec?: string
  /** Optional autk-grammar UrbanSpec shown under the synced Grammar tab alongside `code`. */
  grammarSpec?: string
  /** Optional pyautark Python code shown under the synced Python tab (runs via Pyodide -> AutkGrammar). */
  pythonCode?: string
  /** Element ids passed to `new AutkGrammar(targets)` when running `spec`. */
  targets?: Record<string, string | string[]>
}>(), {
  renderCanvas: true,
})

const { apiMode, setApiMode } = useApiMode()

const { page } = useData()

const apiTabs = computed(() => {
  const hasJs = props.code !== undefined || (props.files !== undefined && props.files.length > 0)
  const hasGrammar = props.spec !== undefined || props.grammarSpec !== undefined
  const hasPython = props.pythonCode !== undefined
  return API_MODES.map((m) => ({
    ...m,
    available:
      (m.id === 'js' && hasJs) ||
      (m.id === 'grammar' && hasGrammar) ||
      (m.id === 'python' && hasPython),
  }))
})

const availableApiModes = computed(() => apiTabs.value.filter((m) => m.available))

const showApiBar = computed(() =>
  availableApiModes.value.length > 1 ||
  (isUnifiedApiPage(page.value.relativePath) && props.spec === undefined),
)

const activeApiMode = computed<ApiMode>(() => {
  if (availableApiModes.value.some((m) => m.id === apiMode.value)) {
    return apiMode.value
  }
  return availableApiModes.value[0]?.id ?? 'js'
})

const isGrammarMode = computed(() => activeApiMode.value === 'grammar')
const isPythonMode = computed(() => activeApiMode.value === 'python')
const captionTitle = computed(() =>
  isGrammarMode.value ? 'Live Spec' : isPythonMode.value ? 'Live Python' : 'Live Code',
)
const captionMeta = computed(() =>
  isGrammarMode.value ? 'autk-grammar' : isPythonMode.value ? 'pyautark · Pyodide' : 'autark · JavaScript',
)

const showCanvas = computed(() => props.renderCanvas)

const out = computed(() => props.out ?? 'both')
const canvasHeightStyle = computed(() => props.canvasHeight ? `${props.canvasHeight}px` : undefined)
const namedMounts = computed(() => props.mounts ?? [])
const editorEl = ref<HTMLElement | null>(null)
let editor: ReturnType<typeof mountPlaygroundEditor> | undefined
const canvasEl = ref<HTMLCanvasElement | null>(null)
const mount = ref<HTMLDivElement | null>(null)
const namedMountRefs = ref<Record<string, HTMLElement | null>>({})
const status = ref('')
const error = ref<string | null>(null)
const isRunning = ref(false)
const outputEl = ref<HTMLDivElement | null>(null)
const consoleEl = ref<HTMLDivElement | null>(null)
const hasConsoleOutput = ref(false)
const hasDomOutput = ref(false)
const viewsEl = ref<HTMLDivElement | null>(null)
/** A grammar or pyautark playground draws its maps and plots in panes arranged by the spec's `layout`, not on the default canvas. */
const arrangesViews = computed(() => props.grammar || isGrammarMode.value || isPythonMode.value)
/** Starts the ids of a spec playground's view elements, so that they are unique on the page. */
const viewIdPrefix = `playground-${Math.random().toString(36).slice(2, 8)}-`

function normalizeCode(src: string): string {
  const lines = src.split('\n')
  while (lines.length && lines[0].trim() === '') lines.shift()
  while (lines.length && lines[lines.length - 1].trim() === '') lines.pop()
  if (lines.length === 0) return ''
  const firstIndent = lines[0].match(/^(\s*)/)?.[1] ?? ''
  if (firstIndent) {
    return lines.map((line) => (line.startsWith(firstIndent) ? line.slice(firstIndent.length) : line)).join('\n')
  }
  return lines.join('\n')
}

function buildInitialFiles(): PlaygroundFile[] {
  if (isPythonMode.value) {
    return [{ label: 'example.py', code: normalizeCode(props.pythonCode ?? '') }]
  }

  if (isGrammarMode.value) {
    return [{ label: 'spec', code: normalizeCode(props.grammarSpec ?? props.spec ?? '') }]
  }

  if (props.files && props.files.length > 0) {
    return props.files.map((file) => ({ label: file.label, code: normalizeCode(file.code) }))
  }

  return [{ label: 'example.ts', code: normalizeCode(props.code ?? '') }]
}

/** Formats loaded tables identically for both autk-grammar and pyautark console runs. */
async function logGrammarTables(grammar: {
  data?: Record<string, Promise<any>>
  grammarEngine?: { context?: any }
}) {
  const db = grammar.grammarEngine?.context
  if (db && typeof db.getWorkspaces === 'function' && db.getWorkspaces().length > 1) {
    const prevWs = typeof db.getCurrentWorkspace === 'function' ? db.getCurrentWorkspace() : undefined
    for (const ws of db.getWorkspaces()) {
      await db.setWorkspace(ws)
      const layers = new Set<string>(
        (typeof db.getLayersMetadata === 'function' ? db.getLayersMetadata() : []).map((t: any) => t.name),
      )
      for (const { name } of db.getTablesMetadata()) {
        if (layers.has(name)) {
          const fc = await db.getLayer(name)
          appendConsole(`[${ws}] ${name}: ${fc.features.length} features`)
          appendConsole(fc.features.slice(0, 3).map((feature: any) => feature.properties))
        } else {
          const rows = await db.getTable(name)
          appendConsole(`[${ws}] ${name}: ${rows.length} rows`)
          appendConsole(rows.slice(0, 3))
        }
      }
    }
    if (prevWs) await db.setWorkspace(prevWs)
    return
  }

  const data = grammar.data ?? {}
  const logged = new Set<string>()
  for (const name of Object.keys(data)) {
    logged.add(name)
    const table = await data[name]
    if (Array.isArray(table?.features)) {
      appendConsole(`${name}: ${table.features.length} features`)
      appendConsole(table.features.slice(0, 3).map((feature: any) => feature.properties))
    } else if (Array.isArray(table)) {
      appendConsole(`${name}: ${table.length} rows`)
      appendConsole(table.slice(0, 3))
    } else {
      appendConsole(`${name}: loaded`)
      appendConsole(table)
    }
  }
  if (db && typeof db.getTablesMetadata === 'function' && typeof db.getTable === 'function') {
    for (const { name } of db.getTablesMetadata()) {
      if (logged.has(name)) continue
      logged.add(name)
      const rows = await db.getTable(name)
      appendConsole(`${name}: ${rows.length} rows`)
      appendConsole(rows.slice(0, 3))
    }
  }
}

/** Wraps the edited spec in the code that runs it. Specs without a map or plot print their tables. */
function getSpecCode(source: string): string {
  return `
    const spec = (${source}
    )
    setStatus('Running the spec...')
    const grammar = new AutkGrammar(__viewTargets(spec, ${JSON.stringify(props.targets ?? {})}))
    await grammar.run(spec)
    clearStatus()
    if (!spec.map && !spec.plot) {
      await __logGrammarTables(grammar)
    }
  `
}

function getUserCode(sources: string[]): string {
  return sources.join('\n\n')
    .replace(/import\s+\*\s+as\s+([A-Za-z_$][\w$]*)\s+from\s*["']d3["']\s*;?/g, 'const $1 = __d3;')
    .replace(/import\s*{[^}]*}\s*from\s*["'][^"']*["']\s*;?/g, '')
    .trim()
}

function appendConsole(value: unknown) {
  if (!consoleEl.value) return
  consoleEl.value.append(renderTextOutput(formatValue(value), 'span'))
  hasConsoleOutput.value = true
}

function clearCanvas() {
  const el = canvasEl.value
  if (!el) return
  const width = Math.max(1, el.clientWidth)
  const height = Math.max(1, el.clientHeight)
  el.width = width
  el.height = height
}

function clearMount() {
  if (mount.value) {
    mount.value.innerHTML = ''
  }
  for (const mountName of Object.keys(namedMountRefs.value)) {
    const el = namedMountRefs.value[mountName]
    if (el) el.innerHTML = ''
  }
  hasDomOutput.value = false
}

function setMountHtml(html: string) {
  if (!mount.value) return
  mount.value.innerHTML = html
  hasDomOutput.value = html.trim().length > 0 || namedMounts.value.length > 0
}

function setNamedMountRef(name: string, el: HTMLElement | null) {
  namedMountRefs.value[name] = el
}

function getNamedMountScopeDeclarations(): string {
  return namedMounts.value
    .filter((mount) => /^[$A-Z_][0-9A-Z_$]*$/i.test(mount.name))
    .map((mount) => `const ${mount.name} = __namedMounts.${mount.name};`)
    .join('\n')
}

function setPlaygroundStatus(message: string) {
  status.value = message
}

function clearPlaygroundStatus() {
  status.value = ''
}

/** The grammars the last run created: the next run and unmounting destroy them, which releases their maps. */
let grammars: Array<{ destroy(): void }> = []
const resources = new PlaygroundResources()
let unmounted = false

function destroyGrammars() {
  const last = grammars
  grammars = []
  for (const grammar of last) grammar.destroy()
}

type ViewTargets = Record<string, string | string[] | undefined>
/** autk-grammar's `arrangeViews`: where each map and plot of a spec goes, as its `layout` says. */
type ArrangeViews = (spec: unknown) => {
  columns: number
  gap: number
  panes: Array<{ kind: 'map' | 'plot', index: number, row: number, column: number }>
}

/** The targets of a spec playground's grammar: the page's own, such as `db`, and an element id for each map and plot. */
function viewTargets(arrangeViews: ArrangeViews, spec: unknown, pageTargets: ViewTargets): ViewTargets {
  const ids: Record<'map' | 'plot', string[]> = { map: [], plot: [] }
  for (const pane of arrangeViews(spec).panes) ids[pane.kind][pane.index] = `${viewIdPrefix}${pane.kind}-${pane.index}`
  return {
    ...pageTargets,
    ...(ids.map.length > 0 && { map: ids.map }),
    ...(ids.plot.length > 0 && { plot: ids.plot }),
  }
}

/**
 * Places a pane for each map and plot of `spec` where `arrangeViews` puts it, on a grid of its columns, `gap` pixels
 * apart, and in it the element the view's target names: a canvas for a map, a div for a plot. Each pane is positioned,
 * since autk-map adds its controls to the canvas's parent. The panes are made at run time, so their styles are inline.
 */
function placeViews(arrangeViews: ArrangeViews, spec: unknown, targets: ViewTargets | undefined) {
  const container = viewsEl.value
  if (!container) return
  const { columns, gap, panes } = arrangeViews(spec)
  Object.assign(container.style, { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: `${gap}px` })
  const placed = new Set(Array.from(container.querySelectorAll('[data-view]'), (element) => element.id))
  for (const pane of panes) {
    const target = targets?.[pane.kind]
    const id = Array.isArray(target) ? target[pane.index] : target
    // A single plot id names one element, which holds every plot.
    if (id === undefined || placed.has(id)) continue
    placed.add(id)

    const isMap = pane.kind === 'map'
    const cell = document.createElement('div')
    Object.assign(cell.style, {
      position: 'relative',
      minWidth: '0',
      gridRow: `${pane.row + 1}`,
      gridColumn: `${pane.column + 1}`,
      ...(isMap
        ? { height: canvasHeightStyle.value ?? '500px', overflow: 'hidden', background: 'var(--vp-c-bg-soft)' }
        : { overflow: 'auto', padding: '12px', background: 'var(--vp-c-bg)' }),
    })
    const element = document.createElement(isMap ? 'canvas' : 'div')
    element.id = id
    element.dataset.view = pane.kind
    Object.assign(element.style, { display: 'block', width: '100%', ...(isMap && { height: '100%' }) })
    cell.appendChild(element)
    container.appendChild(cell)
  }
}

function clearViews() {
  viewsEl.value?.replaceChildren()
}

type GrammarClass = new (...args: any[]) => { destroy(): void, run(spec: unknown): Promise<unknown> }

/**
 * The AutkGrammar class user code sees. It records each grammar it makes, so the next run and unmounting can destroy
 * it, and before a run places the panes of the spec's views, in the elements the grammar's targets name.
 */
function trackGrammars<T extends GrammarClass>(Grammar: T, arrangeViews: ArrangeViews): T {
  const targetsOf = new WeakMap<object, ViewTargets | undefined>()
  return class extends Grammar {
    constructor(...args: any[]) {
      super(...args)
      targetsOf.set(this, args[0])
      grammars.push(this)
    }

    async run(spec: unknown) {
      placeViews(arrangeViews, spec, targetsOf.get(this))
      return super.run(spec)
    }
  }
}

async function runCode() {
  if (!editor || isRunning.value || unmounted) return
  const sources = editor.getSources()
  const started = performance.now()
  isRunning.value = true
  editor.setBusy(true)
  error.value = null
  status.value = 'Running…'
  consoleEl.value?.replaceChildren()
  hasConsoleOutput.value = false

  try {
    await nextTick()
    await resources.dispose()
    destroyGrammars()
    clearCanvas()
    clearViews()
    clearMount()
    outputEl.value?.scrollTo(0, 0)

    if (isPythonMode.value) {
      const { runPyautarkSource } = await import('../../../../playground/pyodide.js')
      const { spec, stdout } = await runPyautarkSource(sources[0], setPlaygroundStatus)
      if (stdout.trim()) appendConsole(stdout.trimEnd())
      if (spec) {
        const runnableSpec = out.value === 'console'
          ? Object.fromEntries(Object.entries(spec).filter(([k]) => k !== 'map' && k !== 'plot' && k !== 'links' && k !== 'layout'))
          : spec
        setPlaygroundStatus('Running UrbanSpec with AutkGrammar…')
        const autkGrammar = await import('@urban-toolkit/autk-grammar')
        const arrangeViews = (autkGrammar as { arrangeViews?: ArrangeViews }).arrangeViews
        if (!('AutkGrammar' in autkGrammar) || !arrangeViews) {
          throw new Error('AutkGrammar is unavailable.')
        }
        const TrackedGrammar = trackGrammars(autkGrammar.AutkGrammar as unknown as GrammarClass, arrangeViews)
        const targets = viewTargets(arrangeViews, runnableSpec, props.targets ?? {})
        const grammar = new TrackedGrammar(targets)
        await grammar.run(runnableSpec)
        if (!('map' in runnableSpec && runnableSpec.map) && !('plot' in runnableSpec && runnableSpec.plot)) {
          await logGrammarTables(grammar as { data?: Record<string, Promise<any>> })
        }
      }
      hasDomOutput.value = (mount.value?.childNodes.length ?? 0) > 0 || namedMounts.value.length > 0 || (viewsEl.value?.childNodes.length ?? 0) > 0
      status.value = `Done in ${((performance.now() - started) / 1000).toFixed(1)} s`
      return
    }

    const autkMap = await import('@urban-toolkit/autk-map')
    const autkDb = await import('@urban-toolkit/autk-db')
    const autkCore = await import('@urban-toolkit/autk-core')
    const autkCompute = await import('@urban-toolkit/autk-compute')
    const autkPlot = await import('@urban-toolkit/autk-plot')
    const autkGrammar = props.grammar || isGrammarMode.value ? await import('@urban-toolkit/autk-grammar') : {}

    const modules: Record<string, unknown> = {
      ...autkMap,
      ...autkDb,
      ...autkCore,
      ...autkCompute,
      ...autkPlot,
      ...autkGrammar,
    }
    modules.AutkDb = resources.track(autkDb.AutkDb)
    modules.AutkMap = resources.track(autkMap.AutkMap)
    modules.AutkPlot = resources.track(autkPlot.AutkPlot)
    const arrangeViews = (autkGrammar as { arrangeViews?: ArrangeViews }).arrangeViews
    if ('AutkGrammar' in autkGrammar && arrangeViews) modules.AutkGrammar = trackGrammars(autkGrammar.AutkGrammar, arrangeViews)

    const scopeDeclarations = Object.keys(modules)
      .filter((key) => /^[$A-Z_][0-9A-Z_$]*$/i.test(key))
      .map((key) => `const ${key} = __modules.${key};`)
      .join('\n')

    const userCode = isGrammarMode.value ? getSpecCode(sources[0]) : getUserCode(sources)

    const namedMountDeclarations = getNamedMountScopeDeclarations()

    const wrapped = `
      return (async () => {
        ${scopeDeclarations}
        ${namedMountDeclarations}
        const canvas = __canvas;
        const mount = __mount;
        const console = __console;
        const output = (html) => __setMountHtml(html);
        const setStatus = (message) => __setStatus(message);
        const clearStatus = () => __clearStatus();
        const clearOutput = () => __clearMount();
        ${userCode}
      })()
    `

    const result = await executeSource(wrapped, {
      __modules: modules,
      __d3: await import('d3'),
      __canvas: canvasEl.value,
      __mount: mount.value,
      __console: captureConsole(appendConsole, () => {
        consoleEl.value?.replaceChildren()
        hasConsoleOutput.value = false
      }),
      __setMountHtml: setMountHtml,
      __setStatus: setPlaygroundStatus,
      __clearStatus: clearPlaygroundStatus,
      __clearMount: clearMount,
      __namedMounts: namedMountRefs.value,
      __viewTargets: (spec: unknown, pageTargets: ViewTargets) => viewTargets(arrangeViews as ArrangeViews, spec, pageTargets),
      __logGrammarTables: logGrammarTables,
    })
    if (result instanceof Node) mount.value?.append(result)
    else if (result !== undefined) {
      if (out.value !== 'dom') appendConsole(result)
      else mount.value?.append(renderTextOutput(formatValue(result)))
    }

    hasDomOutput.value = (mount.value?.childNodes.length ?? 0) > 0 || namedMounts.value.length > 0
    status.value = `Done in ${((performance.now() - started) / 1000).toFixed(1)} s`
  } catch (e: any) {
    error.value = e?.message ?? String(e)
    appendConsole(error.value)
    status.value = 'Run failed'
  } finally {
    isRunning.value = false
    editor?.setBusy(false)
    // A run that ends after the playground is gone still releases its maps.
    if (unmounted) {
      destroyGrammars()
      await resources.dispose()
    }
  }
}

let mountEditorFn: typeof mountPlaygroundEditor | undefined
let baseStorageKey = ''

async function setupEditor() {
  const root = editorEl.value
  if (!root || unmounted) return
  if (!mountEditorFn) {
    const mod = await import('../../../../playground/editor.js')
    mountEditorFn = mod.mountPlaygroundEditor
  }
  if (unmounted) return
  editor?.destroy()
  editor = undefined
  await resources.dispose()
  destroyGrammars()
  clearCanvas()
  clearViews()
  clearMount()
  consoleEl.value?.replaceChildren()
  hasConsoleOutput.value = false
  error.value = null
  status.value = ''

  const modeKey = showApiBar.value ? `${baseStorageKey}:${activeApiMode.value}` : baseStorageKey
  editor = mountEditorFn(root, {
    files: buildInitialFiles(),
    title: captionTitle.value,
    storageKey: modeKey,
    onRun: runCode,
  })
}

onMounted(async () => {
  const root = editorEl.value
  if (!root) return
  const siblings = (root.closest('.vp-doc') ?? document).querySelectorAll('.code-playground__editor')
  baseStorageKey = `autark-playground:${page.value.relativePath}:${Array.from(siblings).indexOf(root)}`
  await setupEditor()
})

watch(activeApiMode, async () => {
  if (!baseStorageKey || unmounted) return
  await setupEditor()
})

onBeforeUnmount(() => {
  unmounted = true
  editor?.destroy()
  editor = undefined
  // A run still going destroys its grammars when it ends.
  if (!isRunning.value) {
    destroyGrammars()
    void resources.dispose().catch(console.error)
  }
})
</script>

<template>
  <div class="code-playground playground-card">
    <div v-if="showApiBar" class="code-playground__api-bar" role="tablist" aria-label="API interface">
      <button
        v-for="mode in apiTabs"
        :key="mode.id"
        type="button"
        role="tab"
        class="code-playground__api-tab"
        :class="{ 'is-active': activeApiMode === mode.id, 'is-disabled': !mode.available }"
        :disabled="!mode.available"
        :aria-disabled="!mode.available"
        :aria-selected="activeApiMode === mode.id"
        @click="mode.available && setApiMode(mode.id, $event.currentTarget as HTMLElement)"
      >
        {{ mode.available ? mode.label : `${mode.label} (soon)` }}
      </button>
    </div>
    <div v-else class="playground-card__caption">
      {{ captionTitle }}
      <span class="playground-card__meta">{{ captionMeta }}</span>
    </div>
    <div ref="editorEl" class="code-playground__editor" />

    <div
      ref="outputEl"
      v-show="status || isRunning || hasConsoleOutput || hasDomOutput"
      class="code-playground__output playground-card__output playground-card__output--stacked"
      tabindex="0"
      role="region"
      aria-label="Playground output"
      aria-live="polite"
    >
      <section v-if="arrangesViews && out !== 'console'" class="code-playground__views-area playground-card__area" aria-label="Views output">
        <div class="playground-card__area-label">Views</div>
        <div ref="viewsEl" class="code-playground__views playground-card__visual" />
      </section>
      <section v-else-if="showCanvas && out !== 'console'" class="playground-card__area" aria-label="Map output">
        <div class="playground-card__area-label">Map</div>
        <div class="code-playground__canvas-wrap playground-card__visual" :style="canvasHeightStyle ? { height: canvasHeightStyle } : undefined">
          <canvas ref="canvasEl" class="code-playground__canvas" :id="canvasId" />
        </div>
      </section>

      <section class="code-playground__dom-area playground-card__area" aria-label="DOM output">
        <div class="playground-card__area-label">Result</div>
        <div ref="mount" class="code-playground__dom-output playground-card__visual" />
      </section>
      <section v-for="namedMount in namedMounts" :key="namedMount.name" v-show="!arrangesViews || Boolean(props.targets)" class="playground-card__area" :aria-label="`${namedMount.kind === 'canvas' ? 'Map' : namedMount.name === 'plot' ? 'Plot' : namedMount.name} output`">
        <div class="playground-card__area-label">{{ namedMount.kind === 'canvas' ? 'Map' : namedMount.name === 'plot' ? 'Plot' : namedMount.name }}</div>
        <component
          :is="namedMount.kind ?? 'div'"
          :id="namedMount.id"
          class="code-playground__named-mount playground-card__visual"
          :class="{ 'code-playground__named-mount--canvas': namedMount.kind === 'canvas' }"
          :style="namedMount.height ? { height: `${namedMount.height}px` } : undefined"
          :ref="(el) => setNamedMountRef(namedMount.name, el as HTMLElement | null)"
        />
      </section>

      <section v-show="hasConsoleOutput && (out !== 'dom' || error !== null)" class="code-playground__console-lines playground-card__area" aria-label="Console output">
        <div class="playground-card__area-label">Console</div>
        <div ref="consoleEl" class="code-playground__console-entries playground-card__console" />
      </section>
    </div>
    <div class="playground-card__state" :class="error ? 'error' : isRunning ? 'run' : 'ok'" role="status">
      <span v-if="!status && !isRunning" class="playground-card__placeholder">Run this example to see the result.</span>
      <template v-else>{{ status || (isRunning ? 'Running…' : '') }}</template>
    </div>
  </div>
</template>

<style scoped>
.code-playground {
  margin: 24px 0 32px;
}

.code-playground__api-bar {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  flex-wrap: wrap;
  padding: 8px 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.code-playground__api-tab {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.25;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s, border-color 0.15s;
}

.code-playground__api-tab:hover:not(:disabled) {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}

.code-playground__api-tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-soft);
}

.code-playground__api-tab.is-disabled {
  color: var(--vp-c-text-3);
  opacity: 0.65;
  cursor: not-allowed;
}

.code-playground__canvas-wrap {
  position: relative;
  width: 100%;
  height: 500px;
  background: var(--vp-c-bg-soft);
}

.code-playground__views {
  display: grid;
}

.code-playground__canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.code-playground__dom-output {
  min-height: 0;
}

.code-playground__views-area:has(.code-playground__views:empty),
.code-playground__dom-area:has(.code-playground__dom-output:empty) {
  display: none;
}

.code-playground__dom-output:not(:has(canvas, svg)) {
  max-height: 18rem;
  overflow: auto;
}

.code-playground__dom-output :deep(button) {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  margin: 4px 6px 4px 0;
  font-size: 0.85rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s, color 0.15s;
}

.code-playground__dom-output :deep(button:hover:not(:disabled)) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.code-playground__dom-output :deep(button:active:not(:disabled)) {
  transform: translateY(1px);
}

.code-playground__dom-output :deep(button:disabled) {
  opacity: 0.55;
  cursor: not-allowed;
}

.code-playground__dom-output :deep(select) {
  padding: 5px 10px;
  font-size: 0.85rem;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  cursor: pointer;
}

.code-playground__dom-output :deep(label) {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--vp-c-text-1);
  margin: 4px 8px 4px 0;
}

.code-playground__named-mount {
  min-height: 120px;
  overflow-x: auto;
}

.code-playground__named-mount--canvas {
  display: block;
  width: 100%;
  background: var(--vp-c-bg-soft);
}

.code-playground :deep(.autk-table-container) {
  border: none !important;
  border-radius: 0 !important;
  display: flex;
  justify-content: center;
}

.code-playground :deep(.autk-table) {
  width: auto !important;
  margin: 0 auto !important;
  text-align: center !important;
}

/* autk-plot draws its axis titles inside the axis groups, whose fill is none, and leaves their color to the page. */
.code-playground :deep(.axis-label) {
  fill: currentColor;
}

.code-playground__console-entries > :deep(*) {
  display: block;
  color: var(--vp-c-text-1);
  word-break: break-word;
  white-space: pre-wrap;
}
</style>
