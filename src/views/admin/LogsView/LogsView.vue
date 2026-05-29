<template src="./LogsView.html"></template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import api        from '@/api/axios'
import PageHeader from '@/components/shared/PageHeader/PageHeader.vue'
import LogsTable  from '@/components/logs/LogsTable/LogsTable.vue'

const ACTIONS = [
  'user.login', 'user.logout',
  'user.created', 'user.updated', 'user.deleted', 'user.password_set',
  'quiz.created', 'quiz.updated', 'quiz.deleted', 'quiz.started', 'quiz.submitted',
  'category.created', 'category.updated', 'category.deleted',
]

const logs = ref([])
const pagination = ref(null)
const loading = ref(false)
const filters = reactive({ action: '' })

async function load(page = 1) {
  loading.value = true
  try {
    const params = { page }
    if (filters.action) params.action = filters.action
    const { data } = await api.get('/admin/logs', { params })
    logs.value = data.data
    pagination.value = data.meta
  }
  finally {
    loading.value = false
  }
}

function reset() { filters.action = ''; load() }

onMounted(() => load())
</script>
