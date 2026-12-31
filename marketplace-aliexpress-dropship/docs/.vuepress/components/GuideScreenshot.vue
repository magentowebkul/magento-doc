<script setup>
import { computed } from 'vue'
import { withBase } from 'vuepress/client'

const props = defineProps({
  steps: { type: String, default: '' },
  file: { type: String, required: true },
  alt: { type: String, required: true },
  width: { type: Number, required: true },
})
const full = computed(() => withBase('/images/' + props.file + '.webp'))
const sources = computed(() => {
  const small = withBase('/images/' + props.file + '@1x.webp')
  return small + ' ' + Math.floor(props.width / 2) + 'w, ' + full.value + ' ' + props.width + 'w'
})
</script>

<template>
  <figure class="guide-screenshot">
    <a :href="full">
    <img :src="full" :srcset="sources" :width="width" :alt="alt"
         sizes="(max-width: 720px) 92vw, 740px" loading="lazy" decoding="async">
    </a>
    <figcaption v-if="steps">
      <ol><li v-for="step in steps.split('|')" :key="step">{{ step }}</li></ol>
    </figcaption>
  </figure>
</template>

<style scoped>
.guide-screenshot { margin: 1rem 0 1.5rem; }
.guide-screenshot img { display: block; max-width: 100%; height: auto; }
.guide-screenshot ol { display: flex; flex-wrap: wrap; gap: .25rem 2rem; margin: .5rem 0 0; padding-left: 1.5rem; font-size: .875rem; }
.guide-screenshot li::marker { font-weight: 700; }
</style>
