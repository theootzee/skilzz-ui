<template src="./AppLogo.html"></template>

<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  // Height of the icon mark in px; text scales relative to it.
  size: { type: Number, default: 32 },
  // Show the "Skilzz" wordmark next to the icon.
  showText: { type: Boolean, default: true },
})

// Unique gradient id so multiple logos on one page don't clash.
const uid = useId()
const gradMark = computed(() => `logo-grad-${uid}`)

const textSize = computed(() => `${(props.size / 32) * 1.3}rem`)
</script>

<style src="./AppLogo.css" scoped></style>
