<template src="./AssignQuizDialog.html"></template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAssignmentStore } from '@/stores/assignment'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  quiz: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'assigned'])

const assignmentStore = useAssignmentStore()
const search = ref('')
const selectedIds = ref([])
const loading = ref(false)
const saving = ref(false)

const initials = (u) => `${u.first_name?.[0] ?? ''}${u.last_name?.[0] ?? ''}`.toUpperCase()

const filteredCustomers = computed(() => {
  const q = search.value.toLowerCase()
  return assignmentStore.customers.filter((c) => {
    if (!q) return true
    const name = `${c.first_name} ${c.last_name}`.toLowerCase()
    return name.includes(q) || c.email.toLowerCase().includes(q)
  })
})

function toggle(id) {
  const idx = selectedIds.value.indexOf(id)
  if (idx === -1) selectedIds.value.push(id)
  else selectedIds.value.splice(idx, 1)
}

watch(() => props.modelValue, async (open) => {
  if (!open || !props.quiz) return
  loading.value = true
  search.value = ''
  await assignmentStore.fetchCustomers()
  const assignees = await assignmentStore.fetchAssignees(props.quiz.id)
  selectedIds.value = assignees.map((a) => a.id)
  loading.value = false
})

async function handleSave() {
  saving.value = true
  try {
    await assignmentStore.assignQuiz(props.quiz.id, selectedIds.value)
    emit('assigned')
    emit('update:modelValue', false)
  }
  finally {
    saving.value = false
  }
}
</script>
