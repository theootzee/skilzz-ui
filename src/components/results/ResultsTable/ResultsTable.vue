<template src="./ResultsTable.html"></template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  attempts: { type: Array, default: () => [] },
  showUser: { type: Boolean, default: true },
  showQuiz: { type: Boolean, default: true },
})

const colSpan = computed(() => 4 + (props.showUser ? 1 : 0) + (props.showQuiz ? 1 : 0))

const formatDate = (iso) => iso ? new Date(iso).toLocaleString() : '—'
</script>
