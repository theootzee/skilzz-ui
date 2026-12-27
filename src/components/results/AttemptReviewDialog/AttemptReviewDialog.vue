<template src="./AttemptReviewDialog.html"></template>

<script setup>
import { ref, watch } from 'vue'
import { useAttemptStore } from '@/stores/attempt'

const props = defineProps({
  modelValue: { type: Boolean, required: true },
  attemptId: { type: Number, default: null },
})

defineEmits(['update:modelValue'])

const attemptStore = useAttemptStore()
const review = ref(null)
const loading = ref(false)

// Format seconds as "Mm Ss" (or "Hh Mm Ss").
function formatDuration(s) {
  if (s === null || s === undefined) return '—'
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  const parts = []
  if (h) parts.push(`${h}h`)
  if (m || h) parts.push(`${m}m`)
  parts.push(`${sec}s`)
  return parts.join(' ')
}

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString() : '—')

// Tint correct answers green, wrong-but-chosen red, others neutral.
function answerStyle(a) {
  if (a.is_correct) return { background: 'rgba(34,197,94,0.12)' }
  if (a.selected) return { background: 'rgba(239,68,68,0.12)' }
  return { background: 'rgba(var(--v-theme-on-surface),0.03)' }
}

watch(
  () => props.modelValue,
  async (open) => {
    if (!open || !props.attemptId) return
    loading.value = true
    review.value = null
    try {
      review.value = await attemptStore.fetchAttemptReview(props.attemptId)
    }
    finally {
      loading.value = false
    }
  },
)
</script>
