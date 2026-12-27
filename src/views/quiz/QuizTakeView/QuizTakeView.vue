<template src="./QuizTakeView.html"></template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'
import { useAttemptStore } from '@/stores/attempt'
import { formatPoints } from '@/utils/format'
import CountdownTimer from '@/components/shared/CountdownTimer/CountdownTimer.vue'

const route = useRoute()
const attemptStore = useAttemptStore()
const { smAndDown: mobile } = useDisplay()

// Smaller, lighter dial on phones; full size on tablet/desktop.
const timerSize = computed(() => (mobile.value ? 66 : 92))
const timerWidth = computed(() => (mobile.value ? 7 : 8))

const state = ref('loading')
const quiz = ref(null)
const attempt = ref(null)
const currentIndex = ref(0)
const selections = ref({})
const submitting = ref(false)
const result = ref(null)
const error = ref('')
const totalSeconds = ref(null)
const perQuestionSeconds = ref(null)   // per-question limit (seconds), or null
const questionTimeLeft = ref(null)     // countdown for the current question
let questionTimer = null
let autosaveTimer = null               // periodic progress save
let lastSavedSnapshot = ''             // skip saves when nothing changed

// --- Proctoring state ---
const proctored = ref(true)       // whether anti-cheat is active for this attempt
let armed = false                  // ignore events until the test is truly running
let finished = false               // submitted or terminated — stop reacting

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

async function handleSubmit() {
  if (submitting.value || state.value !== 'quiz') return
  submitting.value = true
  stopQuestionTimer()
  try {
    const completed = await attemptStore.submitQuiz(attempt.value.id, selections.value)
    result.value = completed
    finished = true
    teardownProctoring()
    await exitFullscreen()
    state.value = 'result'
  }
  finally {
    submitting.value = false
  }
}

function onTimeExpired() {
  handleSubmit()
}

// --- Autosave: persist progress so partial work survives a lost submit ---
async function autosave() {
  if (state.value !== 'quiz' || finished || submitting.value) return
  const snapshot = JSON.stringify(selections.value)
  if (snapshot === lastSavedSnapshot) return
  try {
    await attemptStore.saveProgress(attempt.value.id, selections.value)
    lastSavedSnapshot = snapshot
  }
  catch {
    // best-effort — will retry on the next tick
  }
}

// --- Per-question timer ---
function stopQuestionTimer() {
  if (questionTimer) { clearInterval(questionTimer); questionTimer = null }
}

function startQuestionTimer() {
  stopQuestionTimer()
  if (!perQuestionSeconds.value) { questionTimeLeft.value = null; return }
  questionTimeLeft.value = perQuestionSeconds.value
  questionTimer = setInterval(() => {
    if (questionTimeLeft.value <= 1) {
      stopQuestionTimer()
      advanceOrSubmit()
    }
    else {
      questionTimeLeft.value--
    }
  }, 1000)
}

// Move to the next question, or submit if this was the last one.
function advanceOrSubmit() {
  if (currentIndex.value < quiz.value.questions.length - 1) {
    currentIndex.value++
    startQuestionTimer()
  }
  else {
    handleSubmit()
  }
}

function goNext() {
  if (currentIndex.value < quiz.value.questions.length - 1) {
    currentIndex.value++
    startQuestionTimer()
  }
}

function goPrev() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    startQuestionTimer()
  }
}

// Fisher–Yates shuffle (returns a new array).
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ---------------------------------------------------------------------------
// Proctoring
// ---------------------------------------------------------------------------

async function enterFullscreen() {
  const el = document.documentElement
  try {
    if (el.requestFullscreen) await el.requestFullscreen()
    else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen()
  }
  catch {
    // Browser refused fullscreen — proctoring still works via blur/visibility.
  }
}

async function exitFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen()
    else if (document.webkitFullscreenElement && document.webkitExitFullscreen) await document.webkitExitFullscreen()
  }
  catch { /* ignore */ }
}

// Terminate the test when the candidate leaves the screen.
function terminate(reason) {
  if (finished || state.value !== 'quiz') return
  finished = true
  teardownProctoring()
  if (attempt.value) attemptStore.abandonQuiz(attempt.value.id)
  error.value = reason
  state.value = 'terminated'
  exitFullscreen()
}

function onVisibility() {
  if (armed && document.visibilityState === 'hidden') {
    terminate('You switched away from the test, so it was ended automatically.')
  }
}

function onBlur() {
  if (armed) {
    terminate('You left the test window, so it was ended automatically.')
  }
}

function onFullscreenChange() {
  // Leaving fullscreen mid-test counts as leaving the screen.
  const inFs = document.fullscreenElement || document.webkitFullscreenElement
  if (armed && !inFs) {
    terminate('You exited full-screen mode, so the test was ended automatically.')
  }
}

// Block copy / paste / cut / right-click / dev-tools shortcuts.
function blockEvent(e) {
  e.preventDefault()
  return false
}

function onKeydown(e) {
  const k = e.key?.toLowerCase()
  const blockedCombo =
    (e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'a', 'p', 'u', 's'].includes(k)
  const devtools =
    e.key === 'F12' ||
    ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(k))
  if (blockedCombo || devtools) {
    e.preventDefault()
    return false
  }
}

function setupProctoring() {
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('blur', onBlur)
  document.addEventListener('fullscreenchange', onFullscreenChange)
  document.addEventListener('webkitfullscreenchange', onFullscreenChange)
  document.addEventListener('copy', blockEvent)
  document.addEventListener('paste', blockEvent)
  document.addEventListener('cut', blockEvent)
  document.addEventListener('contextmenu', blockEvent)
  document.addEventListener('keydown', onKeydown, true)
}

function teardownProctoring() {
  armed = false
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('blur', onBlur)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  document.removeEventListener('webkitfullscreenchange', onFullscreenChange)
  document.removeEventListener('copy', blockEvent)
  document.removeEventListener('paste', blockEvent)
  document.removeEventListener('cut', blockEvent)
  document.removeEventListener('contextmenu', blockEvent)
  document.removeEventListener('keydown', onKeydown, true)
}

onMounted(async () => {
  let started
  try {
    // The server returns this attempt's own question subset + quiz settings.
    started = await attemptStore.startQuiz(route.params.id)
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Unable to start this quiz.'
    state.value = 'error'
    return
  }

  attempt.value = started
  // Build the in-memory quiz from the attempt's served questions, shuffling
  // answer order so position can't be relayed.
  quiz.value = {
    ...started.quiz,
    questions: (started.questions || []).map((q) => ({ ...q, answers: shuffle(q.answers) })),
  }

  // Resume-safe: subtract time already elapsed since the attempt started, so a
  // reload continues the countdown instead of restarting it at full duration.
  // The frontend counts down to the raw limit; the server's grace window covers
  // the auto-submit round-trip.
  if (started.quiz?.time_limit) {
    const elapsed = started.started_at
      ? Math.max(0, Math.floor((Date.now() - new Date(started.started_at).getTime()) / 1000))
      : 0
    totalSeconds.value = Math.max(1, started.quiz.time_limit * 60 - elapsed)
  }
  perQuestionSeconds.value = started.quiz?.seconds_per_question || null

  state.value = 'quiz'

  startQuestionTimer()
  // Save progress every 5s (only when something changed) so a dropped
  // connection or closed tab never loses what the candidate has answered.
  autosaveTimer = setInterval(autosave, 5000)

  // Start proctoring: go fullscreen, then arm detection a beat later so the
  // fullscreen transition itself doesn't trip a false "left screen" violation.
  setupProctoring()
  await enterFullscreen()
  setTimeout(() => { armed = true }, 800)
})

onUnmounted(() => {
  teardownProctoring()
  stopQuestionTimer()
  if (autosaveTimer) clearInterval(autosaveTimer)
})
</script>

<style src="./QuizTakeView.css" scoped></style>
