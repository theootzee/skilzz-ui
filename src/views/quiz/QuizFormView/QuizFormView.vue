<template src="./QuizFormView.html"></template>

<script setup>
import { ref, onMounted }       from 'vue'
import { useRoute }             from 'vue-router'
import { useQuizStore }         from '@/stores/quiz'
import PageHeader               from '@/components/shared/PageHeader/PageHeader.vue'
import ConfirmDialog            from '@/components/shared/ConfirmDialog/ConfirmDialog.vue'
import QuizFormDialog           from '@/components/quizzes/QuizFormDialog/QuizFormDialog.vue'
import QuestionList             from '@/components/questions/QuestionList/QuestionList.vue'
import QuestionFormDialog       from '@/components/questions/QuestionFormDialog/QuestionFormDialog.vue'

const route = useRoute()
const quizStore = useQuizStore()

const quiz = ref(null)
const loadingQuiz = ref(true)
const editDialog = ref(false)
const questionDialog = ref(false)
const deleteDialog = ref(false)
const deleting = ref(false)
const selectedQuestion= ref(null)

async function reload() {
  loadingQuiz.value = true
  await quizStore.fetchQuiz(route.params.id)
  quiz.value = quizStore.currentQuiz
  loadingQuiz.value = false
}

async function onQuizSaved({ form }) {
  await quizStore.updateQuiz(route.params.id, form)
  await reload()
}

function openAddQuestion() {
  selectedQuestion.value = null
  questionDialog.value = true
}

function openEditQuestion(question) {
  selectedQuestion.value = question
  questionDialog.value = true
}

function openDeleteQuestion(question) {
  selectedQuestion.value = question
  deleteDialog.value = true
}

async function onQuestionSaved({ form, question }) {
  if (question) {
    await quizStore.updateQuestion(question.id, form)
  }
  else {
    await quizStore.addQuestion(route.params.id, form)
  }
  await reload()
}

async function doDeleteQuestion() {
  deleting.value = true
  try {
    await quizStore.deleteQuestion(selectedQuestion.value.id)
    await reload()
    deleteDialog.value = false
  }
  finally {
    deleting.value = false
  }
}

onMounted(reload)
</script>
