<template src="./UserFormDialog.html"></template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  user: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const formRef = ref(null)
const saving = ref(false)
const error = ref('')

const roles = [
  { title: 'Admin', value: 'admin' },
  { title: 'Tester', value: 'tester' },
  { title: 'Customer',value: 'customer' },
]

const form = ref({ first_name: '', last_name: '', email: '', role: 'customer' })

const required = (v) => !!v || 'Required'
const emailRule = (v) => /.+@.+\..+/.test(v) || 'Invalid email'

watch(() => props.modelValue, (open) => {
  if (open) {
    error.value = ''
    form.value = props.user
      ? { first_name: props.user.first_name, last_name: props.user.last_name, email: props.user.email, role: props.user.role }
      : { first_name: '', last_name: '', email: '', role: 'customer' }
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
    emit('saved', { form: { ...form.value }, user: props.user })
    close()
  }
  catch (e) {
    const errors = e.response?.data?.errors
    error.value = errors ? Object.values(errors).flat().join(' ') : e.response?.data?.message || 'Save failed.'
  }
  finally {
    saving.value = false
  }
}
</script>
