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

  async function fetchAllResults() {
    const { data } = await api.get('/admin/results')
    return data.data
  }

  return { currentAttempt, history, loading, startQuiz, submitQuiz, fetchHistory, fetchQuizResults, fetchAllResults }
})
