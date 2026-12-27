<template src="./SuperAdminLoginView.html"></template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from '@/components/shared/ThemeToggle/ThemeToggle.vue'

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
    const user = await auth.login(form.value)
    if (user.role !== 'superadmin') {
      // Wrong door — this login is only for the platform owner.
      await auth.logout()
      error.value = 'This login is for platform administrators only.'
      return
    }
    router.push('/superadmin/companies')
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Invalid email or password.'
  }
  finally {
    loading.value = false
  }
}
</script>

<style src="./SuperAdminLoginView.css" scoped></style>
