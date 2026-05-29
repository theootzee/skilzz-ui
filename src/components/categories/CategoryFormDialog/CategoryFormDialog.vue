<template src="./CategoryFormDialog.html"></template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  category: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const formRef = ref(null)
const saving = ref(false)
const error = ref('')
const form = ref({ name: '', description: '' })

const required = (v) => !!v || 'Required'

watch(() => props.modelValue, (open) => {
  if (open) {
    error.value = ''
    form.value = props.category
      ? { name: props.category.name, description: props.category.description || '' }
      : { name: '', description: '' }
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
    emit('saved', { form: { ...form.value }, category: props.category })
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
