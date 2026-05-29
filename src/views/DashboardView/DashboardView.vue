<template src="./DashboardView.html"></template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/api/axios'

const auth = useAuthStore()
const stats = ref(null)

const adminStats = computed(() => [
  { label: 'Total Users', value: stats.value?.users?.total, icon: 'mdi-account-group', color: 'primary' },
  { label: 'Admins', value: stats.value?.users?.admins, icon: 'mdi-shield-account',color: 'deep-purple' },
  { label: 'Testers', value: stats.value?.users?.testers, icon: 'mdi-pencil-box', color: 'blue' },
  { label: 'Customers', value: stats.value?.users?.customers, icon: 'mdi-account', color: 'green' },
])

const testerStats = computed(() => [
  { label: 'My Quizzes', value: stats.value?.quizzes?.total, icon: 'mdi-book-open-variant', color: 'primary' },
  { label: 'Active', value: stats.value?.quizzes?.active, icon: 'mdi-eye', color: 'success' },
  { label: 'Total Attempts',value: stats.value?.attempts?.total, icon: 'mdi-check-circle', color: 'info' },
  { label: 'Avg Score', value: stats.value?.attempts?.avg_score,icon: 'mdi-star', color: 'warning' },
])

onMounted(async () => {
  try {
    const { data } = await api.get('/admin/stats')
    stats.value = data
  }
  catch {
    // non-admin won't have access to stats
  }
})
</script>
