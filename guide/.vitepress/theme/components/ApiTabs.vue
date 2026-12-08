<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useData } from 'vitepress'
import { resolvePageApis, useApiMode, type ApiMode } from '../composables/useApiMode'

const slots = useSlots()
const { frontmatter } = useData()
const { apiMode } = useApiMode()

const effectiveMode = computed<ApiMode>(() => {
  const supported = resolvePageApis(frontmatter.value)
  return supported.includes(apiMode.value) ? apiMode.value : supported[0]
})

const hasCurrentSlot = computed(() => Boolean(slots[effectiveMode.value]))
</script>

<template>
  <div v-if="hasCurrentSlot" class="api-tabs">
    <div class="api-tabs__panel">
      <slot v-if="effectiveMode === 'js'" name="js" />
      <slot v-else-if="effectiveMode === 'grammar'" name="grammar" />
      <slot v-else-if="effectiveMode === 'python'" name="python" />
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
