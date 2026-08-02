<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const lessons = [
  ['00-start', '学习路线与环境'],
  ['01-first-inference', '第一次推理'],
  ['02-architecture', '整体架构'],
  ['03-sequence', 'Sequence 状态机'],
  ['04-scheduler', 'Scheduler'],
  ['05-kv-cache', '分页 KV Cache'],
  ['06-prefix-cache', 'Prefix Cache'],
  ['07-prefill-decode', 'Prefill / Decode'],
  ['08-attention', 'Attention'],
  ['09-sampling', 'Sampling'],
  ['10-tensor-parallel', 'Tensor Parallel'],
  ['11-cuda-graph', 'CUDA Graph'],
  ['12-capstone', '综合项目']
]
const completed = ref<string[]>([])

function refresh() {
  completed.value = lessons
    .filter(([id]) => localStorage.getItem(`nano-vllm-guide:${id}`) === 'done')
    .map(([id]) => id)
}

onMounted(() => {
  refresh()
  window.addEventListener('nano-progress', refresh)
  window.addEventListener('storage', refresh)
})
onUnmounted(() => {
  window.removeEventListener('nano-progress', refresh)
  window.removeEventListener('storage', refresh)
})
</script>

<template>
  <section class="course-progress">
    <div class="course-progress__summary">
      <div>
        <span>你的学习进度</span>
        <strong>{{ completed.length }} / {{ lessons.length }}</strong>
      </div>
      <div class="course-progress__bar"><i :style="{ width: `${completed.length / lessons.length * 100}%` }" /></div>
    </div>
    <div class="course-progress__grid">
      <span v-for="([id, name], index) in lessons" :key="id" :class="{ done: completed.includes(id) }">
        {{ completed.includes(id) ? '✓' : index.toString().padStart(2, '0') }} {{ name }}
      </span>
    </div>
  </section>
</template>
