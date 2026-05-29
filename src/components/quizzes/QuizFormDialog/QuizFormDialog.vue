<template src="./QuizFormDialog.html"></template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useCategoryStore } from '@/stores/category'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  quiz: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const categoryStore = useCategoryStore()

const formRef = ref(null)
const saving = ref(false)
const error = ref('')

const form = ref({ title: '', description: '', category_id: null, is_active: true, time_limit: null, pass_score: 1 })

const required = (v) => (v !== null && v !== undefined && v !== '') || 'Required'
const minZero = (v) => v >= 0 || 'Must be ≥ 0'

const categoryItems = computed(() => [
  { id: null, name: '— None —' },
  ...categoryStore.categories,
])

watch(() => props.modelValue, (open) => {
  if (open) {
    error.value = ''
    categoryStore.fetchCategories()
    form.value = props.quiz
      ? {
          title: props.quiz.title,
          description: props.quiz.description || '',
          category_id: props.quiz.category?.id ?? null,
          is_active: props.quiz.is_active,
          time_limit: props.quiz.time_limit,
          pass_score: props.quiz.pass_score,
        }
      : { title: '', description: '', category_id: null, is_active: true, time_limit: null, pass_score: 1 }
  }
})

function close() {
  emit('update:modelValue', false)
}

async function handleSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  saving.value = true
  error.value = ''
  try {
    emit('saved', { form: { ...form.value }, quiz: props.quiz })
    close()
  }
  catch (e) {
    const errors = e.response?.data?.errors
    error.value = errors ? Object.values(errors).flat().join(' ') : 'Save failed.'
  }
  finally {
    saving.value = false
  }
}
</script>
