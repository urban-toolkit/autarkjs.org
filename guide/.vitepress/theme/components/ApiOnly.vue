<script setup lang="ts">
import { computed } from 'vue'
import { useApiMode, type ApiMode } from '../composables/useApiMode'

const props = defineProps<{
  mode: ApiMode | ApiMode[]
}>()

const { apiMode } = useApiMode()
const visible = computed(() =>
  Array.isArray(props.mode) ? props.mode.includes(apiMode.value) : apiMode.value === props.mode,
)
</script>

<template>
  <div v-if="visible" class="api-only">
    <slot />
  </div>
</template>
