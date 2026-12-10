<template>
  <div class="gallery-catalog vp-raw">
    <section v-for="section in catalog" :key="section.id" class="gallery-catalog-section">
      <template v-if="!props.demoApps">
        <h2 :id="section.id">{{ section.title }}</h2>
        <p class="gallery-catalog-description">{{ section.description }}</p>
      </template>

      <div class="gallery-catalog-grid" :class="{ 'gallery-catalog-grid--single-column': props.demoApps }">
        <template v-if="props.demoApps">
          <article
            v-for="example in section.cards"
            :key="example.href"
            class="gallery-catalog-card gallery-catalog-card--demo"
          >
            <span class="gallery-catalog-image">
              <img
                :src="example.img"
                :alt="example.title"
                loading="lazy"
                @error="hideImage"
              />
            </span>

            <div class="gallery-catalog-body">
              <div class="gallery-catalog-header">
                <a :href="example.href" class="gallery-catalog-title gallery-catalog-title-link" :title="example.title">
                  {{ example.title }}
                </a>
                <a
                  v-if="example.paper"
                  :href="example.paper.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="gallery-catalog-paper"
                  :title="`Read original paper: ${example.paper.citation}`"
                >
                  <svg class="gallery-catalog-paper-icon" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                    <path fill="currentColor" d="M3.5 1.75A1.75 1.75 0 0 1 5.25 0h5.586c.464 0 .909.184 1.237.513l2.414 2.414c.329.328.513.773.513 1.237v10.086A1.75 1.75 0 0 1 13.25 16h-8A1.75 1.75 0 0 1 3.5 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h8a.25.25 0 0 0 .25-.25V4.5h-2.75A1.25 1.25 0 0 1 9.5 3.25V1.5Zm5.75.56V3.25c0 .138.112.25.25.25h1.19ZM6.25 7.25a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5Zm0 3a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5Z"/>
                  </svg>
                  <span>{{ example.paper.citation }}</span>
                  <span class="gallery-catalog-paper-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
              <p class="gallery-catalog-text">{{ example.description }}</p>
              <span class="gallery-catalog-tags">
                <span
                  v-for="module in example.modules"
                  :key="module"
                  class="gallery-catalog-tag"
                  :style="{ '--module-color': modules[module].color }"
                >{{ module }}</span>
              </span>
            </div>
          </article>
        </template>

        <template v-else>
          <a
            v-for="example in section.cards"
            :key="example.href"
            :href="example.href"
            class="gallery-catalog-card"
            :title="example.title"
          >
            <span class="gallery-catalog-image">
              <img
                :src="example.img"
                :alt="example.title"
                loading="lazy"
                @error="hideImage"
              />
            </span>

            <span class="gallery-catalog-body">
              <span class="gallery-catalog-title">{{ example.title }}</span>
              <span class="gallery-catalog-text">{{ example.description }}</span>
              <span class="gallery-catalog-tags">
                <span
                  v-for="module in example.modules"
                  :key="module"
                  class="gallery-catalog-tag"
                  :style="{ '--module-color': modules[module].color }"
                >{{ module }}</span>
              </span>
            </span>
          </a>
        </template>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { examples, modules, sections } from '../../../../gallery/catalog'
import { demoApps } from '../data/demoApps'
import { gallerySupportedApis } from '../data/galleryMultiLib'
import { useApiMode } from '../composables/useApiMode'

const props = defineProps<{ demoApps?: boolean }>()
const { apiMode } = useApiMode()

const allSections = sections.map(section => ({
  ...section,
  cards: examples.filter(example => example.section === section.id).map(example => ({
    ...example,
    href: `/gallery/examples/${example.id.toLowerCase()}`,
    img: `/imgs/gallery/${example.id}.png`,
    apis: gallerySupportedApis(example.id),
  })),
}))

const catalog = computed(() => {
  if (props.demoApps) {
    return [{
      id: 'full-applications',
      cards: [...demoApps].sort((a, b) => Number(Boolean(b.paper)) - Number(Boolean(a.paper))),
    }]
  }
  const mode = apiMode.value
  return allSections
    .map(section => ({
      ...section,
      cards: section.cards.filter(card => card.apis.includes(mode)),
    }))
    .filter(section => section.cards.length > 0)
})

/** A missing screenshot leaves the card's accent panel instead of a broken icon. */
function hideImage(event: Event) {
  (event.target as HTMLImageElement).style.display = 'none'
}
</script>

<style scoped>
.gallery-catalog-section + .gallery-catalog-section {
  margin-top: 56px;
}

.gallery-catalog-section h2 {
  margin: 0;
  padding-top: 0;
  border-top: 0;
  font-size: 1.6rem;
  letter-spacing: -0.02em;
}

.gallery-catalog-description {
  margin: 6px 0 20px;
  color: var(--vp-c-text-2);
}

.gallery-catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 20px;
}

.gallery-catalog-grid--single-column {
  grid-template-columns: minmax(0, 1fr);
}

.gallery-catalog-grid--single-column .gallery-catalog-card {
  position: relative;
  flex-direction: row;
  align-items: center;
  padding: 12px;
  gap: 16px;
}

.gallery-catalog-grid--single-column .gallery-catalog-image {
  flex: 0 0 clamp(120px, 30%, 220px);
  overflow: hidden;
  border-radius: 8px;
}

.gallery-catalog-grid--single-column .gallery-catalog-body {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 4px 4px 0;
  gap: 8px;
}

.gallery-catalog-grid--single-column .gallery-catalog-text {
  margin: 0;
  -webkit-line-clamp: 3;
}

.gallery-catalog-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
}

.gallery-catalog-title-link {
  color: inherit;
  text-decoration: none;
}

.gallery-catalog-title-link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}

.gallery-catalog-paper {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.4;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s, background-color 0.2s;
}

.gallery-catalog-paper:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.gallery-catalog-paper-icon {
  flex: 0 0 auto;
  opacity: 0.85;
}

.gallery-catalog-paper-arrow {
  font-size: 0.72rem;
  opacity: 0.75;
}

@media (max-width: 640px) {
  .gallery-catalog-grid--single-column .gallery-catalog-card {
    flex-direction: column;
    align-items: stretch;
  }

  .gallery-catalog-grid--single-column .gallery-catalog-image {
    flex: none;
    width: 100%;
  }

  .gallery-catalog-grid--single-column .gallery-catalog-body {
    padding: 4px 2px;
  }
}

.gallery-catalog-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s;
}

.gallery-catalog-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.gallery-catalog-image {
  position: relative;
  display: block;
  aspect-ratio: 16 / 9;
  background:
    radial-gradient(120% 120% at 15% 15%, color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent), transparent 60%),
    var(--vp-c-bg-alt);
}

.gallery-catalog-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}


.gallery-catalog-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px 16px;
}

.gallery-catalog-title {
  font-weight: 700;
  line-height: 1.3;
}

.gallery-catalog-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  line-height: 1.5;
}

.gallery-catalog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.gallery-catalog-tag {
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--module-color) 55%, transparent);
  color: var(--module-color);
  font-size: 0.72rem;
  font-weight: 600;
}
</style>
