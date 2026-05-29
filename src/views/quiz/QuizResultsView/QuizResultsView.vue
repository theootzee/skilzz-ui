<template src="./QuizResultsView.html"></template>

<script setup>
import { ref, onMounted }   from 'vue'
import { useRoute }         from 'vue-router'
import { useAttemptStore }  from '@/stores/attempt'
import api                  from '@/api/axios'
import PageHeader           from '@/components/shared/PageHeader/PageHeader.vue'
import ResultsTable         from '@/components/results/ResultsTable/ResultsTable.vue'

const route = useRoute()
const attemptStore = useAttemptStore()

const quiz = ref(null)
const results = ref([])
const loading = ref(true)

onMounted(async () => {
  const { data } = await api.get(`/quizzes/${route.params.id}`)
  quiz.value = data.data ?? data
  results.value = await attemptStore.fetchQuizResults(route.params.id)
  loading.value = false
})
</script>
