<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(defineProps<{
  src: string
  title: string
  height?: number
}>(), { height: 560 })

const url = computed(() => withBase(props.src))
</script>

<template>
  <section class="html-lab" :aria-label="`${title}互动实验`">
    <header class="html-lab__header">
      <div>
        <span class="html-lab__eyebrow">HTML INTERACTIVE LAB</span>
        <strong>{{ title }}</strong>
      </div>
      <a :href="url" target="_blank" rel="noreferrer">单独打开 ↗</a>
    </header>
    <iframe
      :src="url"
      :title="title"
      :style="{ height: `${height}px` }"
      loading="lazy"
      sandbox="allow-scripts allow-same-origin"
    />
  </section>
</template>
