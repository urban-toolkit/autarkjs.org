<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { resolvePageApis, useApiMode, type ApiMode } from '../composables/useApiMode'

const props = defineProps<{
  mode: ApiMode | ApiMode[]
}>()

const { frontmatter } = useData()
const { apiMode } = useApiMode()

const effectiveMode = computed<ApiMode>(() => {
  const supported = resolvePageApis(frontmatter.value)
  return supported.includes(apiMode.value) ? apiMode.value : supported[0]
})

const visible = computed(() =>
  Array.isArray(props.mode) ? props.mode.includes(effectiveMode.value) : effectiveMode.value === props.mode,
)
</script>

<template>
  <div v-if="visible" class="api-only">
    <slot />
  </div>
</template>
