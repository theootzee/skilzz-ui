import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useAssignmentStore = defineStore('assignment', () => {
  const assignments = ref([])
  const customers = ref([])
  const loading = ref(false)

  async function fetchMyAssignments() {
    loading.value = true
    try {
      const { data } = await api.get('/my/assignments')
      assignments.value = data.data ?? data
    }
    finally {
      loading.value = false
    }
  }

  async function fetchCustomers() {
    const { data } = await api.get('/users', { params: { role: 'customer' } })
    customers.value = data.data ?? data
  }

  async function fetchAssignees(quizId) {
    const { data } = await api.get(`/quizzes/${quizId}/assignees`)
    return data.data ?? data
  }

  async function assignQuiz(quizId, userIds) {
    await api.post(`/quizzes/${quizId}/assign`, { user_ids: userIds })
  }

  return { assignments, customers, loading, fetchMyAssignments, fetchCustomers, fetchAssignees, assignQuiz }
})
