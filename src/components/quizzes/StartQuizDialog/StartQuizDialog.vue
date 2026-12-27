<template src="./StartQuizDialog.html"></template>

<script setup>
defineProps({
  modelValue: { type: Boolean, required: true },
  quiz: { type: Object, default: null },
  loading: { type: Boolean, default: false },
})

defineEmits(['update:modelValue', 'confirm'])
</script>
