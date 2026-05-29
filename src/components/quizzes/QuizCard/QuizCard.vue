<template src="./QuizCard.html"></template>

<script setup>
defineProps({
  quiz: { type: Object, required: true },
  isCustomer: { type: Boolean, default: false },
})

defineEmits(['edit', 'delete', 'assign'])
</script>
