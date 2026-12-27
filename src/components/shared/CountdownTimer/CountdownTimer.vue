<template src="./CountdownTimer.html"></template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  duration: { type: Number, required: true }, // total seconds
  autostart: { type: Boolean, default: true },
  size: { type: Number, default: 92 },
  width: { type: Number, default: 8 },
})

const emit = defineEmits(['expired'])

const remaining = ref(props.duration)
let timer = null

const fraction = computed(() =>
  props.duration > 0 ? (remaining.value / props.duration) * 100 : 0,
)

// Last 10s = critical, last 15% (min 30s) = warning.
const danger = computed(() => remaining.value <= 10)
const warn = computed(
  () => !danger.value && remaining.value <= Math.max(30, props.duration * 0.15),
)
const color = computed(() => (danger.value ? 'error' : warn.value ? 'warning' : 'primary'))

const label = computed(() => {
  const s = Math.max(0, remaining.value)
  const pad = (n) => String(n).padStart(2, '0')
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`
})

function tick() {
  remaining.value -= 1
  if (remaining.value <= 0) {
    remaining.value = 0
    stop()
    emit('expired')
  }
}

function start() {
  stop()
  timer = setInterval(tick, 1000)
}

function stop() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  if (props.autostart) start()
})

onUnmounted(stop)

defineExpose({ start, stop, remaining })
</script>

<style src="./CountdownTimer.css" scoped></style>
