<template src="./DemoView.html"></template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const form = ref({ first_name: '', last_name: '', email: '', company: '' })
const error = ref('')
const loading = ref(false)
const submitted = ref(false)
const sentEmail = ref('')
const formRef = ref(null)

const required = (v) => (!!v && String(v).trim() !== '') || 'Required'
const emailRule = (v) => /.+@.+\..+/.test(v) || 'Enter a valid email'

const perks = [
  'Your own private HR workspace',
  'Invite your team — testers and candidates',
  'Build quizzes, assign them and view results',
  'Full access for 3 days — no credit card',
]

async function handleSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  loading.value = true
  error.value = ''
  try {
    await auth.startDemo(form.value)
    sentEmail.value = form.value.email
    submitted.value = true
  }
  catch (e) {
    const errors = e.response?.data?.errors
    if (errors) {
      error.value = Object.values(errors).flat().join(' ')
    }
    else if (e.response?.data?.message) {
      error.value = e.response.data.message
    }
    else if (!e.response) {
      // No response at all = couldn't reach the API (server/DB not running).
      error.value = 'Cannot reach the server. Please make sure the backend is running and try again.'
    }
    else {
      error.value = 'Something went wrong on our end. Please try again in a moment.'
    }
  }
  finally {
    loading.value = false
  }
}
</script>
