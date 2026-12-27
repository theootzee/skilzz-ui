<template src="./LoginView.html"></template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from '@/components/shared/ThemeToggle/ThemeToggle.vue'
import AppLogo from '@/components/shared/AppLogo/AppLogo.vue'

const auth = useAuthStore()
const router = useRouter()

const form = ref({ email: '', password: '' })
const error = ref('')
const loading = ref(false)
const showPass = ref(false)

// Where each role lands after signing in.
function homeForRole(role) {
  if (role === 'superadmin') return '/superadmin/companies'
  if (role === 'admin')      return '/admin/users'
  if (role === 'tester')     return '/quizzes'
  if (role === 'customer')   return '/browse'
  return '/'
}

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    const user = await auth.login(form.value)
    router.push(homeForRole(user.role))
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
