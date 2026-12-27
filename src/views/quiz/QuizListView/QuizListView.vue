<template src="./QuizListView.html"></template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter }                from 'vue-router'
import { useAuthStore }             from '@/stores/auth'
import { useQuizStore }             from '@/stores/quiz'
import { useCategoryStore }         from '@/stores/category'
import { useAssignmentStore }       from '@/stores/assignment'
import PageHeader                   from '@/components/shared/PageHeader/PageHeader.vue'
import ConfirmDialog                from '@/components/shared/ConfirmDialog/ConfirmDialog.vue'
import QuizCard                     from '@/components/quizzes/QuizCard/QuizCard.vue'
import QuizFilters                  from '@/components/quizzes/QuizFilters/QuizFilters.vue'
import QuizFormDialog               from '@/components/quizzes/QuizFormDialog/QuizFormDialog.vue'
import AssignQuizDialog             from '@/components/quizzes/AssignQuizDialog/AssignQuizDialog.vue'
import StartQuizDialog              from '@/components/quizzes/StartQuizDialog/StartQuizDialog.vue'

const auth = useAuthStore()
const quizStore = useQuizStore()
const categoryStore = useCategoryStore()
const assignmentStore = useAssignmentStore()
const router = useRouter()

const activeCategory = ref(null)
const selected = ref(null)
const selectedForAssign = ref(null)
const quizToStart = ref(null)
const formDialog = ref(false)
const deleteDialog = ref(false)
const assignDialog = ref(false)
const startDialog = ref(false)
const starting = ref(false)
const deleting = ref(false)

const displayedQuizzes = computed(() =>
  auth.isCustomer ? assignmentStore.assignments : quizStore.quizzes
)
const isLoading = computed(() =>
  auth.isCustomer ? assignmentStore.loading : quizStore.loading
)

onMounted(() => {
  if (auth.isCustomer) {
    assignmentStore.fetchMyAssignments()
  }
  else {
    Promise.all([quizStore.fetchQuizzes(), categoryStore.fetchCategories()])
  }
})

function filterByCategory(id) {
  activeCategory.value = id
  quizStore.fetchQuizzes(1, id)
}

function openCreate()  { selected.value = null; formDialog.value = true }
function openEdit(quiz)   { selected.value = quiz; formDialog.value = true }
function openDelete(quiz) { selected.value = quiz; deleteDialog.value = true }
function openAssign(quiz) { selectedForAssign.value = quiz; assignDialog.value = true }
function openStart(quiz)  { quizToStart.value = quiz; startDialog.value = true }

function confirmStart() {
  starting.value = true
  router.push(`/quizzes/${quizToStart.value.id}/take`)
}

async function onSaved({ form, quiz }) {
  if (quiz) {
    await quizStore.updateQuiz(quiz.id, form)
    await quizStore.fetchQuizzes(1, activeCategory.value)
  }
  else {
    const created = await quizStore.createQuiz(form)
    router.push(`/quizzes/${created.id}/edit`)
  }
}

async function doDelete() {
  deleting.value = true
  try {
    await quizStore.deleteQuiz(selected.value.id)
    deleteDialog.value = false
  }
  finally {
    deleting.value = false
  }
}
</script>
