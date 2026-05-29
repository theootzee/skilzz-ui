<template src="./UserTable.html"></template>

<script setup>
defineProps({
  users: { type: Array, default: () => [] },
})

defineEmits(['edit', 'delete'])

const roleColor = (role) => ({ admin: 'deep-purple', tester: 'blue', customer: 'green' }[role] ?? 'grey')

const initials = (u) => `${u.first_name?.[0] ?? ''}${u.last_name?.[0] ?? ''}`.toUpperCase()

const formatDate = (iso) => iso ? new Date(iso).toLocaleDateString() : '—'
</script>
