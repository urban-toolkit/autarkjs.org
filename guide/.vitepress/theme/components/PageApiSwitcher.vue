<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { API_MODES, isUnifiedApiPage, resolvePageApis, useApiMode, type ApiMode } from '../composables/useApiMode'

const { page, frontmatter } = useData()
const { apiMode, setApiMode } = useApiMode()

const visible = computed(() => {
  if (frontmatter.value.layout === 'home') return false
  return isUnifiedApiPage(page.value.relativePath)
})

const supportedApis = computed(() => resolvePageApis(frontmatter.value))

const effectiveMode = computed<ApiMode>(() =>
  supportedApis.value.includes(apiMode.value) ? apiMode.value : supportedApis.value[0],
)

const tabs = computed(() =>
  API_MODES.map((m) => ({
    ...m,
    available: supportedApis.value.includes(m.id),
  })),
)
</script>

<template>
  <nav v-if="visible" class="page-api-switcher" role="tablist" aria-label="Documentation interface">
    <button
      v-for="mode in tabs"
      :key="mode.id"
      type="button"
      role="tab"
      class="page-api-switcher__tab"
      :class="{ 'is-active': effectiveMode === mode.id, 'is-disabled': !mode.available }"
      :disabled="!mode.available"
      :aria-disabled="!mode.available"
      :aria-selected="effectiveMode === mode.id"
      :title="!mode.available ? `${mode.label} is not yet supported on this page` : undefined"
      @click="mode.available && setApiMode(mode.id, $event.currentTarget as HTMLElement)"
    >
      {{ mode.label }}
    </button>
  </nav>
</template>

<style scoped>
.page-api-switcher {
  display: flex;
  align-items: center;
  gap: 22px;
  margin: 4px 0 22px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.page-api-switcher__tab {
  position: relative;
  appearance: none;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  padding: 6px 2px 9px;
  margin-bottom: -1px;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, opacity 0.15s;
}

.page-api-switcher__tab:hover:not(:disabled) {
  color: var(--vp-c-text-1);
}

.page-api-switcher__tab.is-active {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  border-bottom-color: var(--vp-c-brand-1);
}

.page-api-switcher__tab.is-disabled {
  color: var(--vp-c-text-3);
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
