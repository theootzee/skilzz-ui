<template src="./ResultsTable.html"></template>

<script setup>
import { computed, ref } from 'vue'
import { formatPoints } from '@/utils/format'
import AttemptReviewDialog from '@/components/results/AttemptReviewDialog/AttemptReviewDialog.vue'

const props = defineProps({
  attempts: { type: Array, default: () => [] },
  showUser: { type: Boolean, default: true },
  showQuiz: { type: Boolean, default: true },
})

// +1 column for the Review action.
const colSpan = computed(() => 5 + (props.showUser ? 1 : 0) + (props.showQuiz ? 1 : 0))

const formatDate = (iso) => iso ? new Date(iso).toLocaleString() : '—'

const reviewDialog = ref(false)
const reviewId = ref(null)

function openReview(attempt) {
  reviewId.value = attempt.id
  reviewDialog.value = true
}
</script>
