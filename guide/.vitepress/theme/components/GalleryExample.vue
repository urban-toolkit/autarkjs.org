<template>
  <div class="gallery-example-shell">
    <header class="gallery-example-bar">
      <div class="gallery-example-bar__left">
        <a class="gallery-example-bar__back" href="/gallery/">← Gallery</a>
        <span class="gallery-example-bar__sep" aria-hidden="true">/</span>
        <span class="gallery-example-bar__title">{{ title }}</span>
      </div>
      <nav class="gallery-example-tabs" role="tablist" aria-label="Example library">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          class="gallery-example-tab"
          :class="{ 'is-active': effectiveMode === tab.id, 'is-disabled': !tab.available }"
          :disabled="!tab.available"
          :aria-disabled="!tab.available"
          :aria-selected="effectiveMode === tab.id"
          :title="!tab.available ? `${tab.label} does not yet support this example` : undefined"
          @click="tab.available && setApiMode(tab.id)"
        >
          {{ tab.label }}
        </button>
      </nav>
    </header>

    <iframe
      ref="iframeEl"
      class="gallery-example-frame"
      :src="embedSrc"
      :title="title"
      :style="{ height: `${frameHeight}px` }"
      allow="fullscreen"
      loading="eager"
    ></iframe>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import hljs from 'highlight.js/lib/core'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import { examples } from '../../../../gallery/catalog'
import { API_MODES, useApiMode, type ApiMode } from '../composables/useApiMode'
import { galleryFocus, galleryMultiLib, gallerySupportedApis } from '../data/galleryMultiLib'

hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('python', python)

const props = defineProps<{
  /** Catalog example id (e.g. D01). */
  id?: string
  /** Built example page, relative to the site root. */
  src: string
  title: string
}>()

const { apiMode, setApiMode } = useApiMode()
const { isDark } = useData()

const variant = computed(() => (props.id ? galleryMultiLib[props.id.toUpperCase()] : undefined))
const supportedApis = computed<ApiMode[]>(() => (props.id ? gallerySupportedApis(props.id) : ['js']))

const effectiveMode = computed<ApiMode>(() =>
  supportedApis.value.includes(apiMode.value) ? apiMode.value : 'js',
)

const tabs = computed(() =>
  API_MODES.map((m) => ({
    ...m,
    available: supportedApis.value.includes(m.id),
  })),
)

const activeCode = computed(() => {
  const id = props.id?.toUpperCase()
  const focus = id ? galleryFocus[id] : undefined
  if (effectiveMode.value === 'grammar') return (focus?.grammar ?? variant.value?.grammar ?? '').trim()
  if (effectiveMode.value === 'python') return (focus?.python ?? variant.value?.python ?? '').trim()
  return ''
})

const minimalExample = computed(() => {
  if (effectiveMode.value === 'grammar' && variant.value?.grammar) {
    return `import { AutkGrammar } from '@urban-toolkit/autk-grammar';

const spec = ${variant.value.grammar.trim()};

const grammar = new AutkGrammar({ map: 'map', plot: 'plot' });
await grammar.run(spec);`
  }
  if (effectiveMode.value === 'python' && variant.value?.python) {
    return variant.value.python.trim()
  }
  return ''
})

const relatedExamples = computed(() => {
  const current = props.id ? examples.find((item) => item.id.toUpperCase() === props.id!.toUpperCase()) : undefined
  if (!current) return []
  return examples
    .filter((item) => item.section === current.section && item.id !== current.id && gallerySupportedApis(item.id).includes(effectiveMode.value))
    .slice(0, 3)
})

function highlight(code: string, lang: 'typescript' | 'python'): string {
  if (!code) return ''
  return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
}

const iframeEl = ref<HTMLIFrameElement | null>(null)
const embedSrc = computed(() => `${props.src}?embed=1`)

function frame() {
  return iframeEl.value
}

/** The example is same-origin, so its palette follows the site's theme. */
function syncTheme() {
  const doc = frame()?.contentDocument
  if (!doc) return
  const site = getComputedStyle(document.documentElement)
  const root = doc.documentElement
  for (const token of ['--vp-c-bg', '--vp-c-bg-alt', '--vp-c-bg-soft', '--vp-c-text-1', '--vp-c-text-2', '--vp-c-divider', '--vp-c-brand-1']) {
    root.style.setProperty(token, site.getPropertyValue(token).trim())
  }
  root.classList.toggle('dark', isDark.value)
  root.style.colorScheme = isDark.value ? 'dark' : 'light'
}

const frameHeight = ref(720)

function measureFrame() {
  const doc = frame()?.contentDocument
  if (!doc) return
  const h = Math.ceil(doc.documentElement.getBoundingClientRect().height)
  if (Number.isFinite(h) && h > 0) {
    frameHeight.value = Math.min(2600, Math.max(520, h + 2))
  }
}

function syncCanvasHeight() {
  const doc = frame()?.contentDocument
  if (!doc || typeof window === 'undefined') return
  const px = Math.min(640, Math.max(400, Math.round(window.innerHeight * 0.58)))
  let style = doc.getElementById('autk-host-canvas-height') as HTMLStyleElement | null
  if (!style) {
    style = doc.createElement('style')
    style.id = 'autk-host-canvas-height'
    doc.head.appendChild(style)
  }
  style.textContent = `.gallery-example .map-stage { min-height: ${px}px !important; }`
}

/**
 * Swap the `.example-learning` section right inside the iframe's own DOM so
 * `autark`, `autk-grammar`, and `pyautark` share the exact same CSS, margins,
 * typography, and layout with zero pixel shift.
 */
function syncIframeLearning() {
  const doc = frame()?.contentDocument
  if (!doc) return
  syncCanvasHeight()

  const jsLearning = doc.querySelector<HTMLElement>('section.example-learning:not([data-autk-alt])')
  if (!jsLearning) return

  let altLearning = doc.querySelector<HTMLElement>('section.example-learning[data-autk-alt]')
  if (effectiveMode.value === 'js' || !activeCode.value) {
    jsLearning.style.display = ''
    if (altLearning) altLearning.style.display = 'none'
    requestAnimationFrame(measureFrame)
    return
  }

  if (!altLearning) {
    altLearning = doc.createElement('section')
    altLearning.className = 'example-learning'
    altLearning.dataset.autkAlt = 'true'
    jsLearning.after(altLearning)
  }

  const lang = effectiveMode.value === 'python' ? 'python' : 'typescript'
  const libDesc = effectiveMode.value === 'grammar' ? 'autk-grammar specification' : 'pyautark script'
  const relatedHtml = relatedExamples.value.length
    ? `<h2>Related examples</h2><ul>${relatedExamples.value
        .map((item) => `<li><a href="/gallery/examples/${item.id.toLowerCase()}" target="_top">${item.title}</a></li>`)
        .join('')}</ul>`
    : ''

  altLearning.innerHTML = `
    <h2>API in focus</h2>
    <p>The exact ${libDesc} for this feature. The minimal runnable example below is self-contained and may simplify the live demo.</p>
    <pre class="task-code"><code>${highlight(activeCode.value, lang)}</code></pre>
    <details class="example-source">
      <summary>Minimal runnable example</summary>
      <pre><code>${highlight(minimalExample.value, lang)}</code></pre>
    </details>
    ${relatedHtml}
  `

  jsLearning.style.display = 'none'
  altLearning.style.display = ''
  requestAnimationFrame(() => {
    measureFrame()
    requestAnimationFrame(measureFrame)
  })
}

let stopThemeWatch: (() => void) | null = null
let stopModeWatch: (() => void) | null = null

function onMessage(event: MessageEvent) {
  if (event.source !== frame()?.contentWindow) return
  if (event.data?.type !== 'autk-gallery-height') return
  const height = Number(event.data.height)
  if (Number.isFinite(height)) frameHeight.value = Math.min(2600, Math.max(520, Math.ceil(height) + 2))
}

onMounted(() => {
  const iframe = frame()
  if (!iframe) return
  const onLoad = () => {
    syncTheme()
    syncIframeLearning()
    iframe.contentWindow?.postMessage({ type: 'autk-gallery-measure' }, '*')
  }
  const onResize = () => {
    syncCanvasHeight()
    requestAnimationFrame(measureFrame)
  }
  iframe.addEventListener('load', onLoad)
  window.addEventListener('message', onMessage)
  window.addEventListener('resize', onResize)
  syncTheme()
  syncIframeLearning()
  stopThemeWatch = watch(isDark, syncTheme, { flush: 'post' }) as unknown as () => void
  stopModeWatch = watch(effectiveMode, async () => {
    await nextTick()
    syncIframeLearning()
  }, { flush: 'post' }) as unknown as () => void

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
  })
})

onUnmounted(() => {
  window.removeEventListener('message', onMessage)
  stopThemeWatch?.()
  stopModeWatch?.()
})
</script>

<style scoped>
.gallery-example-shell {
  width: 100%;
}

.gallery-example-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding: 12px 32px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.gallery-example-bar__left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 0.9rem;
}

.gallery-example-bar__back {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
  white-space: nowrap;
}

.gallery-example-bar__back:hover {
  text-decoration: underline;
}

.gallery-example-bar__sep {
  color: var(--vp-c-text-3);
}

.gallery-example-bar__title {
  color: var(--vp-c-text-1);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gallery-example-tabs {
  display: flex;
  align-items: center;
  gap: 18px;
}

.gallery-example-tab {
  position: relative;
  appearance: none;
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  padding: 6px 2px 8px;
  margin-bottom: -13px;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, opacity 0.15s;
}

.gallery-example-tab:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
  border-radius: 3px;
}

.gallery-example-tab:hover:not(:disabled) {
  color: var(--vp-c-text-1);
}

.gallery-example-tab.is-active {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  border-bottom-color: var(--vp-c-brand-1);
}

.gallery-example-tab.is-disabled {
  color: var(--vp-c-text-3);
  opacity: 0.45;
  cursor: not-allowed;
}

.gallery-example-frame {
  display: block;
  width: 100%;
  min-height: 520px;
  max-height: 2600px;
  border: 0;
  background: var(--vp-c-bg);
}

@media (max-width: 600px) {
  .gallery-example-bar {
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
