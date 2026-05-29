<template src="./ResultsView.html"></template>

<script setup>
import { ref, onMounted }    from 'vue'
import { useAttemptStore }   from '@/stores/attempt'
import PageHeader            from '@/components/shared/PageHeader/PageHeader.vue'
import ResultsTable          from '@/components/results/ResultsTable/ResultsTable.vue'

const attemptStore = useAttemptStore()
const results = ref([])
const loading = ref(true)

onMounted(async () => {
  results.value = await attemptStore.fetchAllResults()
  loading.value = false
})
</script>
