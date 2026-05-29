<template src="./AppBar.html"></template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const homeRoute = computed(() => {
  if (auth.isAdmin)    return '/admin/users'
  if (auth.isTester)   return '/quizzes'
  return '/browse'
})

const initials = computed(() => {
  const u = auth.user
  if (!u) return '?'
  return `${u.first_name?.[0] ?? ''}${u.last_name?.[0] ?? ''}`.toUpperCase()
})

const roleColor = computed(() =>
  ({ admin: 'deep-purple', tester: 'blue', customer: 'green' }[auth.user?.role] ?? 'grey')
)

async function handleLogout() {
  await auth.logout()
  router.push('/login')
}
</script>

<style src="./AppBar.css" scoped></style>
