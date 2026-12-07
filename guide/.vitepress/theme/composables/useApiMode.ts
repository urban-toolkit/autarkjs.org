import { nextTick, ref } from 'vue'

export type ApiMode = 'js' | 'grammar' | 'python'

export const API_MODES: ReadonlyArray<{ id: ApiMode; label: string; shortLabel: string }> = [
  { id: 'js', label: 'autark', shortLabel: 'autark' },
  { id: 'grammar', label: 'autk-grammar', shortLabel: 'autk-grammar' },
  { id: 'python', label: 'pyautark', shortLabel: 'pyautark' },
]

export function isUnifiedApiPage(relativePath?: string): boolean {
  const rel = relativePath || ''
  return rel === 'introduction.md' || /^autk-(db|map|compute|plot)\//.test(rel)
}

const STORAGE_KEY = 'autark-api-mode'
const VALID_MODES = new Set<ApiMode>(['js', 'grammar', 'python'])

const apiMode = ref<ApiMode>('js')
let initialized = false

function readInitialMode(): ApiMode {
  if (typeof window === 'undefined') return 'js'
  const param = new URLSearchParams(window.location.search).get('api') as ApiMode | null
  if (param && VALID_MODES.has(param)) return param
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as ApiMode | null
    if (saved && VALID_MODES.has(saved)) return saved
  } catch {
    /* localStorage may be unavailable */
  }
  return 'js'
}

export function setApiMode(mode: ApiMode, anchorEl?: HTMLElement | null): void {
  if (!VALID_MODES.has(mode) || apiMode.value === mode) return
  const beforeTop = anchorEl && typeof window !== 'undefined'
    ? anchorEl.getBoundingClientRect().top
    : null

  apiMode.value = mode
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    /* localStorage may be unavailable */
  }

  if (anchorEl && beforeTop !== null) {
    const restore = () => {
      if (!anchorEl.isConnected) return
      const delta = anchorEl.getBoundingClientRect().top - beforeTop
      if (Math.abs(delta) > 0.5) {
        window.scrollBy({ top: delta, behavior: 'instant' as ScrollBehavior })
      }
    }
    void nextTick(() => {
      restore()
      requestAnimationFrame(() => {
        restore()
        requestAnimationFrame(restore)
      })
    })
  }
}

export function useApiMode() {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true
    apiMode.value = readInitialMode()
  }
  return { apiMode, setApiMode }
}
