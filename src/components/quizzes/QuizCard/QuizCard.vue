<template src="./QuizCard.html"></template>

<script setup>
import { formatPoints } from '@/utils/format'

defineProps({
  quiz: { type: Object, required: true },
  isCustomer: { type: Boolean, default: false },
})

defineEmits(['edit', 'delete', 'assign', 'start'])
</script>

<style src="./QuizCard.css" scoped></style>
