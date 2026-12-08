<script setup lang="ts">
import { setApiMode } from '../composables/useApiMode'
</script>

<template>
  <div class="hero-links" aria-label="Autark interfaces">
    <span class="hero-links__label">Pick your interface</span>
    <div class="hero-links__row">
      <span class="hero-links__item">
        <a href="/introduction?api=js" title="JavaScript / TypeScript API" @click="setApiMode('js')">autark</a>
        <a class="hero-link-badge" href="https://www.npmjs.com/package/@urban-toolkit/autk" title="@urban-toolkit/autk on npm">
          <img alt="autark npm version" src="https://img.shields.io/npm/v/@urban-toolkit/autk?label=&color=10b981&logo=npm&labelColor=111827" />
        </a>
      </span>
      <span class="hero-links__dot" aria-hidden="true">·</span>
      <span class="hero-links__item">
        <a href="/introduction?api=grammar" title="Declarative JSON / UrbanSpec grammar" @click="setApiMode('grammar')">autk-grammar</a>
        <a class="hero-link-badge" href="https://www.npmjs.com/package/@urban-toolkit/autk-grammar" title="autk-grammar on npm">
          <img alt="autk-grammar npm version" src="https://img.shields.io/npm/v/@urban-toolkit/autk-grammar?label=&color=f43f5e&logo=npm&labelColor=111827" />
        </a>
      </span>
      <span class="hero-links__dot" aria-hidden="true">·</span>
      <span class="hero-links__item">
        <a href="/introduction?api=python" title="Python & Jupyter notebooks" @click="setApiMode('python')">pyautark</a>
        <a class="hero-link-badge" href="https://pypi.org/project/pyautark/" title="pyautark on PyPI">
          <img alt="pyautark PyPI version" src="https://img.shields.io/pypi/v/pyautark?label=&color=3b82f6&logo=pypi&logoColor=white&labelColor=111827" />
        </a>
      </span>
    </div>
  </div>
</template>

<style scoped>
.hero-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin: 22px auto 0;
  width: 100%;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.hero-links__label {
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
}

.hero-links__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 10px;
}

.hero-links__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.hero-links__dot {
  color: var(--vp-c-text-3);
}

.hero-links a {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.hero-links a:hover {
  text-decoration: underline;
}

.hero-links .hero-link-badge {
  display: inline-flex;
  align-items: center;
  line-height: 0;
}

.hero-link-badge img {
  height: 20px;
}
</style>
