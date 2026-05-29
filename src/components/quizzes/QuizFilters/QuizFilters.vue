<template src="./QuizFilters.html"></template>

<script setup>
defineProps({
  modelValue: { type: Number, default: null },
  categories: { type: Array, default: () => [] },
})

defineEmits(['update:modelValue'])
</script>

<style src="./QuizFilters.css" scoped></style>
