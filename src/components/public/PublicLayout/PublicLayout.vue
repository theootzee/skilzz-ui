<template src="./PublicLayout.html"></template>

<script setup>
import { ref } from 'vue'
import AppLogo from '@/components/shared/AppLogo/AppLogo.vue'
import ThemeToggle from '@/components/shared/ThemeToggle/ThemeToggle.vue'

const drawer = ref(false)

const nav = [
  { title: 'Home', to: '/' },
  { title: 'Features', to: '/features' },
  { title: 'Pricing', to: '/pricing' },
  { title: 'About', to: '/about' },
]

const year = new Date().getFullYear()
</script>

<style src="./PublicLayout.css" scoped></style>
