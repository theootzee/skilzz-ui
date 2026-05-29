<template src="./QuizTakeView.html"></template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import { useAttemptStore } from '@/stores/attempt'

const route = useRoute()
const quizStore = useQuizStore()
const attemptStore = useAttemptStore()

const state = ref('loading')
const quiz = ref(null)
const attempt = ref(null)
const currentIndex = ref(0)
const selections = ref({})
const submitting = ref(false)
const result = ref(null)
const timeLeft = ref(null)
let timer = null

const currentQuestion = computed(() => quiz.value?.questions[currentIndex.value])
const progress = computed(() => ((currentIndex.value + 1) / (quiz.value?.questions?.length || 1)) * 100)

function isSelected(answerId) {
  return selections.value[currentQuestion.value?.id]?.includes(answerId)
}

function hasAnswer(qIndex) {
  const q = quiz.value?.questions[qIndex]
  return q && selections.value[q.id]?.length > 0
}

function toggleAnswer(answerId) {
  const qId = currentQuestion.value.id
  const type = currentQuestion.value.type
  if (!selections.value[qId]) selections.value[qId] = []
  if (type === 'single') {
    selections.value[qId] = [answerId]
  }
  else {
    const idx = selections.value[qId].indexOf(answerId)
    if (idx === -1) selections.value[qId].push(answerId)
    else selections.value[qId].splice(idx, 1)
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

async function handleSubmit() {
  submitting.value = true
  try {
    const completed = await attemptStore.submitQuiz(attempt.value.id, selections.value)
    result.value = completed
    state.value = 'result'
    if (timer) clearInterval(timer)
  }
  finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await quizStore.fetchQuiz(route.params.id)
  quiz.value = quizStore.currentQuiz
  const started = await attemptStore.startQuiz(route.params.id)
  attempt.value = started
  if (quiz.value.time_limit) {
    timeLeft.value = quiz.value.time_limit * 60
    timer = setInterval(() => {
      if (timeLeft.value <= 0) { clearInterval(timer); handleSubmit() }
      else timeLeft.value--
    }, 1000)
  }
  state.value = 'quiz'
})

onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<style src="./QuizTakeView.css" scoped></style>
