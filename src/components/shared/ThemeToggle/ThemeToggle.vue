<template src="./ThemeToggle.html"></template>

<script setup>
import { computed } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()

const isDark = computed(() => theme.global.current.value.dark)

function toggleTheme() {
  const next = isDark.value ? 'skilzz' : 'skilzzDark'
  theme.global.name.value = next
  localStorage.setItem('theme', next === 'skilzzDark' ? 'dark' : 'light')
}
</script>
