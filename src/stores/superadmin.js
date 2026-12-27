import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useSuperAdminStore = defineStore('superadmin', () => {
  const companies = ref([])
  const loading = ref(false)

  async function fetchCompanies() {
    loading.value = true
    try {
      const { data } = await api.get('/superadmin/companies')
      companies.value = data.data ?? data
    }
    finally {
      loading.value = false
    }
  }

  // Replace a company in the list with the server's updated copy.
  function replace(updated) {
    const i = companies.value.findIndex((c) => c.id === updated.id)
    if (i !== -1) companies.value[i] = updated
  }

  async function activate(id) {
    const { data } = await api.patch(`/superadmin/companies/${id}/activate`)
    replace(data.data ?? data)
  }

  async function deactivate(id) {
    const { data } = await api.patch(`/superadmin/companies/${id}/deactivate`)
    replace(data.data ?? data)
  }

  async function reactivate(id) {
    const { data } = await api.patch(`/superadmin/companies/${id}/reactivate`)
    replace(data.data ?? data)
  }

  // Re-send the activation link to a company admin whose link expired.
  async function resendInvite(id) {
    const { data } = await api.post(`/superadmin/companies/${id}/resend-invite`)
    return data.message
  }

  return { companies, loading, fetchCompanies, activate, deactivate, reactivate, resendInvite }
})
