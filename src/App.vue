<template src="./App.html"></template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import AppBar from '@/components/shared/AppBar/AppBar.vue'

const auth = useAuthStore()
</script>
