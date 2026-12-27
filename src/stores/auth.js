import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api/axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = computed(() => !!token.value)
  const isSuperAdmin = computed(() => user.value?.role === 'superadmin')
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isTester = computed(() => user.value?.role === 'tester')
  const isCustomer = computed(() => user.value?.role === 'customer')

  function setAuth(userData, tokenData) {
    user.value = userData
    token.value = tokenData
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', tokenData)
  }

  function clearAuth() {
    user.value = null
    token.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  async function login(credentials) {
    const { data } = await api.post('/login', credentials)
    setAuth(data.user, data.token)
    return data.user
  }

  async function register(payload) {
    const { data } = await api.post('/register', payload)
    setAuth(data.user, data.token)
    return data.user
  }

  async function startDemo(payload) {
    // No auto-login — the visitor gets a set-password invite by email.
    const { data } = await api.post('/demo', payload)
    return data
  }

  async function logout() {
    await api.post('/logout').catch(() => {})
    clearAuth()
  }

  async function fetchProfile() {
    const { data } = await api.get('/profile')
    user.value = data.data ?? data
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  return { user, token, isAuthenticated, isSuperAdmin, isAdmin, isTester, isCustomer, login, register, startDemo, logout, fetchProfile }
})
