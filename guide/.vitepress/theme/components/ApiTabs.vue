<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { API_MODES, useApiMode, type ApiMode } from '../composables/useApiMode'

const slots = useSlots()
const { apiMode, setApiMode } = useApiMode()

const tabs = computed(() =>
  API_MODES.map((m) => ({
    ...m,
    available: Boolean(slots[m.id]),
  })),
)

const availableModes = computed(() => tabs.value.filter((m) => m.available))

const activeMode = computed<ApiMode>(() => {
  if (availableModes.value.some((m) => m.id === apiMode.value)) {
    return apiMode.value
  }
  return availableModes.value[0]?.id ?? 'js'
})
</script>

<template>
  <div class="api-tabs">
    <div class="api-tabs__bar" role="tablist" aria-label="API interface">
      <button
        v-for="mode in tabs"
        :key="mode.id"
        type="button"
        role="tab"
        class="api-tabs__tab"
        :class="{ 'is-active': activeMode === mode.id, 'is-disabled': !mode.available }"
        :disabled="!mode.available"
        :aria-disabled="!mode.available"
        :aria-selected="activeMode === mode.id"
        @click="mode.available && setApiMode(mode.id, $event.currentTarget as HTMLElement)"
      >
        {{ mode.available ? mode.label : `${mode.label} (soon)` }}
      </button>
    </div>
    <div class="api-tabs__panel" role="tabpanel">
      <slot v-if="activeMode === 'js'" name="js" />
      <slot v-else-if="activeMode === 'grammar'" name="grammar" />
      <slot v-else-if="activeMode === 'python'" name="python" />
    </div>
  </div>
</template>

<style scoped>
.api-tabs {
  margin: 16px 0 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.api-tabs__bar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.api-tabs__tab {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s, border-color 0.15s;
}

.api-tabs__tab:hover:not(:disabled) {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}

.api-tabs__tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-soft);
}

.api-tabs__tab.is-disabled {
  color: var(--vp-c-text-3);
  opacity: 0.65;
  cursor: not-allowed;
}

.api-tabs__panel {
  padding: 0;
}

.api-tabs__panel :deep(div[class*='language-']) {
  margin: 0;
  border-radius: 0;
}

.api-tabs__panel :deep(pre) {
  border-radius: 0;
}
</style>
