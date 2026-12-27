<template src="./AppBar.html"></template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from '@/components/shared/ThemeToggle/ThemeToggle.vue'
import AppLogo from '@/components/shared/AppLogo/AppLogo.vue'

const auth = useAuthStore()
const router = useRouter()
const openChangePasswordModal = false;

const homeRoute = computed(() => {
  if (auth.isSuperAdmin) return '/superadmin/companies'
  if (auth.isAdmin)      return '/admin/users'
  if (auth.isTester)     return '/quizzes'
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

function openChangePassword() {
  
}

async function handleLogout() {
  const wasSuperAdmin = auth.isSuperAdmin
  await auth.logout()
  router.push(wasSuperAdmin ? '/superadmin/login' : '/login')
}
</script>

<style src="./AppBar.css" scoped></style>
