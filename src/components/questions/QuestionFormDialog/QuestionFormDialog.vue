<template src="./QuestionFormDialog.html"></template>

<style src="./QuestionFormDialog.css" scoped></style>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  question: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const formRef = ref(null)
const saving = ref(false)
const error = ref('')

const defaultForm = () => ({
  question_text: '',
  type: 'single',
  points: 1,
  answers: [
    { answer_text: '', is_correct: false },
    { answer_text: '', is_correct: false },
  ],
})

const form = ref(defaultForm())

const required = (v) => !!v || 'Required'
const minOne = (v) => v >= 1 || 'Min 1'

watch(() => props.modelValue, (open) => {
  if (open) {
    error.value = ''
    if (props.question) {
      form.value = {
        question_text: props.question.question_text,
        type: props.question.type,
        points: props.question.points,
        answers: props.question.answers.map((a) => ({
          id: a.id,
          answer_text: a.answer_text,
          is_correct: a.is_correct,
          order: a.order,
        })),
      }
    }
    else {
      form.value = defaultForm()
    }
  }
})

function addAnswer() {
  form.value.answers.push({ answer_text: '', is_correct: false })
}

function toggleCorrect(idx) {
  if (form.value.type === 'single') {
    form.value.answers.forEach((a, i) => { a.is_correct = i === idx })
  }
  else {
    form.value.answers[idx].is_correct = !form.value.answers[idx].is_correct
  }
}

function close() {
  emit('update:modelValue', false)
}

async function handleSubmit() {
  const { valid } = await formRef.value.validate()
  if (!valid || form.value.answers.length < 2) return

  saving.value = true
  error.value = ''
  try {
    emit('saved', { 
      form: { 
        ...form.value, 
        answers: form.value.answers.map((a, i) => ({ ...a, order: i })) }, 
        question: props.question 
      })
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


