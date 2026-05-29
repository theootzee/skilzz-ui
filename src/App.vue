<template src="./App.html"></template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import AppBar from '@/components/AppBar/AppBar.vue'

const auth = useAuthStore()
</script>
