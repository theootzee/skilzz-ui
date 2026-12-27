<template src="./CompaniesView.html"></template>

<script setup>
import { onMounted, ref } from 'vue'
import { useSuperAdminStore } from '@/stores/superadmin'
import PageHeader from '@/components/shared/PageHeader/PageHeader.vue'

const store = useSuperAdminStore()
const busyId = ref(null)
const snackbar = ref(false)
const snackbarText = ref('')

const statusMeta = {
  active: { color: 'success', icon: 'mdi-check-circle', label: 'Active' },
  trial: { color: 'warning', icon: 'mdi-clock-outline', label: 'Trial' },
  deactivated: { color: 'error', icon: 'mdi-cancel', label: 'Deactivated' },
}

const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString() : '—')

async function run(id, action) {
  busyId.value = id
  try {
    await store[action](id)
  }
  finally {
    busyId.value = null
  }
}

async function resend(id) {
  busyId.value = id
  try {
    const msg = await store.resendInvite(id)
    snackbarText.value = msg || 'Activation link re-sent.'
  }
  catch (e) {
    snackbarText.value = e.response?.data?.message || 'Could not resend the link.'
  }
  finally {
    snackbar.value = true
    busyId.value = null
  }
}

onMounted(() => store.fetchCompanies())
</script>
