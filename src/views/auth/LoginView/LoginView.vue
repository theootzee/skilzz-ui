<template src="./LoginView.html"></template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const form = ref({ email: '', password: '' })
const error = ref('')
const loading = ref(false)
const showPass = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(form.value)
    router.push('/dashboard')
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Invalid email or password.'
  }
  finally {
    loading.value = false
  }
}
</script>

<style src="./LoginView.css" scoped></style>
