import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useQuizStore = defineStore('quiz', () => {
  const quizzes = ref([])
  const currentQuiz = ref(null)
  const pagination = ref(null)
  const loading = ref(false)

  async function fetchQuizzes(page = 1, categoryId = null) {
    loading.value = true
    try {
      const params = { page }
      if (categoryId) params.category_id = categoryId
      const { data } = await api.get('/quizzes', { params })
      quizzes.value = data.data
      pagination.value = data.meta
    }
    finally {
      loading.value = false
    }
  }

  async function fetchQuiz(id) {
    loading.value = true
    try {
      const { data } = await api.get(`/quizzes/${id}`)
      currentQuiz.value = data.data ?? data
    }
    finally {
      loading.value = false
    }
  }

  async function createQuiz(payload) {
    const { data } = await api.post('/quizzes', payload)
    return data.data ?? data
  }

  async function updateQuiz(id, payload) {
    const { data } = await api.put(`/quizzes/${id}`, payload)
    return data.data ?? data
  }

  async function deleteQuiz(id) {
    await api.delete(`/quizzes/${id}`)
    quizzes.value = quizzes.value.filter((q) => q.id !== id)
  }

  async function addQuestion(quizId, payload) {
    const { data } = await api.post(`/quizzes/${quizId}/questions`, payload)
    return data.data ?? data
  }

  async function updateQuestion(questionId, payload) {
    const { data } = await api.put(`/questions/${questionId}`, payload)
    return data.data ?? data
  }

  async function deleteQuestion(questionId) {
    await api.delete(`/questions/${questionId}`)
  }

  return {
    quizzes, currentQuiz, pagination, loading,
    fetchQuizzes, fetchQuiz, createQuiz, updateQuiz, deleteQuiz,
    addQuestion, updateQuestion, deleteQuestion,
  }
})
