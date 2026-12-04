---
title: pyautark Examples
aside: true
outline: false
---

<script setup>
import { PYAUTARK_EXAMPLES } from '../../.vitepress/theme/data/pyautarkExamples'

const examples = PYAUTARK_EXAMPLES.map((example) => ({
  href: `/pyautark/examples/${example.slug}`,
  img: example.img,
  title: example.title,
  description: example.description,
  tags: example.tags,
}))

const filters = [
  { id: 'data', className: 'case-tag--data' },
  { id: 'compute', className: 'case-tag--compute' },
  { id: 'map', className: 'case-tag--map' },
  { id: 'plot', className: 'case-tag--plot' },
]
</script>

# pyautark Examples

Explore declarative Python examples built with **[pyautark](/pyautark/)**. Each script constructs an `ak.Spec` that serializes to an [UrbanSpec](/grammar/) and renders in Jupyter (`spec.widget()`), a native window (`spec.window()`), or standalone HTML (`spec.save_html()`).

<GalleryPageGrid :examples="examples" :filters="filters" filter-label="Filter by spec section" />
