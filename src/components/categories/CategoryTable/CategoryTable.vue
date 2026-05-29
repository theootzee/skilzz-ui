<template src="./CategoryTable.html"></template>

<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
})

defineEmits(['edit', 'delete'])
</script>
