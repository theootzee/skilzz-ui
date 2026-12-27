<template src="./SetPasswordView.html"></template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/api/axios'
import AppLogo from '@/components/shared/AppLogo/AppLogo.vue'

const route = useRoute()
const router = useRouter()
let redirectTimer = null

const email = ref('')
const token = ref('')
const form = ref({ password: '', password_confirmation: '' })
const error = ref('')
const loading = ref(false)
const state = ref('form')
const showPass = ref(false)
const showPass2 = ref(false)

onMounted(() => {
  token.value = route.query.token || ''
  email.value = route.query.email || ''
  if (!token.value || !email.value) state.value = 'invalid'
})

onUnmounted(() => {
  if (redirectTimer) clearTimeout(redirectTimer)
})

async function handleSubmit() {
  if (form.value.password !== form.value.password_confirmation) {
    error.value = 'Passwords do not match.'
    return
  }
  error.value = ''
  loading.value = true
  try {
    await api.post('/set-password', { token: token.value, email: email.value, ...form.value })
    state.value = 'success'
    // Briefly show the success message, then send them to the login page.
    redirectTimer = setTimeout(() => router.push('/login'), 2500)
  }
  catch (e) {
    const msg = e.response?.data?.message
    if (msg?.includes('expired') || msg?.includes('invalid')) {
      state.value = 'invalid'
    }
    else {
      const errors = e.response?.data?.errors
      error.value = errors ? Object.values(errors).flat().join(' ') : msg || 'Something went wrong.'
    }
  }
  finally {
    loading.value = false
  }
}
</script>

<style src="./SetPasswordView.css" scoped></style>
