import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useAttemptStore = defineStore('attempt', () => {
  const currentAttempt = ref(null)
  const history = ref([])
  const loading = ref(false)

  async function startQuiz(quizId) {
    const { data } = await api.post(`/quizzes/${quizId}/start`)
    currentAttempt.value = data.data ?? data
    return currentAttempt.value
  }

  async function submitQuiz(attemptId, answers) {
    const { data } = await api.post(`/attempts/${attemptId}/submit`, { answers })
    currentAttempt.value = data.data ?? data
    return currentAttempt.value
  }

  // Autosave in-progress answers so partial work survives a lost submit.
  // Best-effort: the caller swallows failures and retries on the next tick.
  async function saveProgress(attemptId, answers) {
    await api.post(`/attempts/${attemptId}/progress`, { answers })
  }

  // Terminate the attempt because the candidate left the test screen.
  // Uses sendBeacon-friendly fire-and-forget; failures are swallowed.
  async function abandonQuiz(attemptId) {
    try {
      await api.post(`/attempts/${attemptId}/abandon`)
    }
    catch {
      // best-effort — the server also guards against resuming
    }
  }

  async function fetchHistory() {
    loading.value = true
    try {
      const { data } = await api.get('/my/attempts')
      history.value = data.data
    }
    finally {
      loading.value = false
    }
  }

  async function fetchQuizResults(quizId) {
    const { data } = await api.get(`/quizzes/${quizId}/results`)
    return data.data
  }

  // Full per-question review of one attempt (tester/admin).
  async function fetchAttemptReview(attemptId) {
    const { data } = await api.get(`/attempts/${attemptId}/review`)
    return data.data ?? data
  }

  return { currentAttempt, history, loading, startQuiz, submitQuiz, saveProgress, abandonQuiz, fetchHistory, fetchQuizResults, fetchAttemptReview }
})
