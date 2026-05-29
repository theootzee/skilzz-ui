<template src="./MyResultsView.html"></template>

<script setup>
import { onMounted }       from 'vue'
import { useAttemptStore } from '@/stores/attempt'
import PageHeader          from '@/components/shared/PageHeader/PageHeader.vue'
import ResultsTable        from '@/components/results/ResultsTable/ResultsTable.vue'

const attemptStore = useAttemptStore()

onMounted(() => attemptStore.fetchHistory())
</script>
