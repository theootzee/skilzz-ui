<template src="./QuestionList.html"></template>

<script setup>
defineProps({
  questions: { type: Array, default: () => [] },
})

defineEmits(['edit', 'delete'])
</script>
