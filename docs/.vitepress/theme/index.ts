import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'
import HtmlLab from './components/HtmlLab.vue'
import ExerciseCard from './components/ExerciseCard.vue'
import CourseProgress from './components/CourseProgress.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HtmlLab', HtmlLab)
    app.component('ExerciseCard', ExerciseCard)
    app.component('CourseProgress', CourseProgress)
  }
} satisfies Theme
