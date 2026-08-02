<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

const props = defineProps<{
  id: string
  question: string
  choices: string[]
  correct: number
  explanation: string
  task: string
}>()

const selected = ref<number | null>(null)
const submitted = ref(false)
const completed = ref(false)
const storageKey = computed(() => `nano-vllm-guide:${props.id}`)
const isCorrect = computed(() => selected.value === props.correct)

onMounted(() => {
  completed.value = localStorage.getItem(storageKey.value) === 'done'
})

function submit() {
  if (selected.value === null) return
  submitted.value = true
  if (isCorrect.value) {
    completed.value = true
    localStorage.setItem(storageKey.value, 'done')
    window.dispatchEvent(new CustomEvent('nano-progress'))
  }
}

function reset() {
  selected.value = null
  submitted.value = false
}
</script>

<template>
  <section class="exercise-card" :class="{ 'is-complete': completed }">
    <div class="exercise-card__topline">
      <span>课后习题</span>
      <span>{{ completed ? '✓ 已掌握' : '等待完成' }}</span>
    </div>
    <h3>{{ question }}</h3>
    <div class="exercise-card__choices" role="radiogroup" :aria-label="question">
      <button
        v-for="(choice, index) in choices"
        :key="choice"
        type="button"
        :class="{ selected: selected === index }"
        @click="selected = index; submitted = false"
      >
        <span>{{ String.fromCharCode(65 + index) }}</span>{{ choice }}
      </button>
    </div>
    <div class="exercise-card__actions">
      <button type="button" class="primary" :disabled="selected === null" @click="submit">提交答案</button>
      <button type="button" @click="reset">重做</button>
    </div>
    <div v-if="submitted" class="exercise-card__feedback" :class="isCorrect ? 'correct' : 'wrong'">
      <strong>{{ isCorrect ? '回答正确' : '再想一步' }}</strong>
      <p>{{ explanation }}</p>
    </div>
    <div class="exercise-card__task">
      <strong>动手任务</strong>
      <p>{{ task }}</p>
    </div>
  </section>
</template>
