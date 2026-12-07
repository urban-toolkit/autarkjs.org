<script setup lang="ts">
import { computed } from 'vue'
import { useApiMode } from '../composables/useApiMode'

const props = defineProps<{
  pkg: string
  color: string
}>()

const { apiMode } = useApiMode()

const badge = computed(() => {
  if (apiMode.value === 'grammar') {
    return {
      href: 'https://www.npmjs.com/package/@urban-toolkit/autk-grammar',
      alt: 'autk-grammar npm version',
      src: 'https://img.shields.io/npm/v/@urban-toolkit/autk-grammar?label=&color=f43f5e&logo=npm&labelColor=111827',
    }
  }
  if (apiMode.value === 'python') {
    return {
      href: 'https://pypi.org/project/pyautark/',
      alt: 'pyautark PyPI version',
      src: 'https://img.shields.io/pypi/v/pyautark?label=&color=3b82f6&logo=pypi&logoColor=white&labelColor=111827',
    }
  }
  return {
    href: `https://www.npmjs.com/package/@urban-toolkit/${props.pkg}`,
    alt: `${props.pkg} npm version`,
    src: `https://img.shields.io/npm/v/@urban-toolkit/${props.pkg}?label=&color=${props.color}&logo=npm&labelColor=111827`,
  }
})
</script>

<template>
  <a class="pkg-badge" :href="badge.href">
    <img :alt="badge.alt" :src="badge.src" />
  </a>
</template>
