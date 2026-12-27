<template src="./UsersView.html"></template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api           from '@/api/axios'
import ConfirmDialog from '@/components/shared/ConfirmDialog/ConfirmDialog.vue'
import UserFormDialog from '@/components/users/UserFormDialog/UserFormDialog.vue'

const users = ref([])
const error = ref('')
const selected = ref(null)
const formDialog = ref(false)
const deleteDialog = ref(false)
const deleting = ref(false)
const blockDialog = ref(false)
const blocking = ref(false)
const loading = ref(false)
const search = ref('')
const filterRole = ref(null)

const roleColor = (r) => ({ admin: 'deep-purple', tester: 'blue', customer: 'green' }[r] ?? 'grey')
const roleIcon = (r) => ({ admin: 'mdi-shield-account', tester: 'mdi-pencil-box', customer: 'mdi-account' }[r] ?? 'mdi-account')
const initials = (u) => u ? `${u.first_name?.[0] ?? ''}${u.last_name?.[0] ?? ''}`.toUpperCase() : ''
const formatDate = (iso) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

const roleStats = computed(() => [
  { role: 'admin', label: 'Admins', color: 'deep-purple', icon: 'mdi-shield-account', count: users.value.filter(u => u.role === 'admin').length },
  { role: 'tester', label: 'Testers', color: 'blue', icon: 'mdi-pencil-box', count: users.value.filter(u => u.role === 'tester').length },
  { role: 'customer',label: 'Customers', color: 'green', icon: 'mdi-account', count: users.value.filter(u => u.role === 'customer').length },
  { role: null, label: 'Total', color: 'primary', icon: 'mdi-account-group', count: users.value.length },
])

const filteredUsers = computed(() => {
  let list = users.value
  if (filterRole.value) list = list.filter(u => u.role === filterRole.value)
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(u =>
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    )
  }
  return list
})

function toggleFilter(role) {
  filterRole.value = filterRole.value === role ? null : role
}

async function loadUsers() {
  loading.value = true
  try {
    const { data } = await api.get('/admin/users')
    users.value = data.data
  }
  finally {
    loading.value = false
  }
}

function openCreate() { 
  selected.value = null; 
  formDialog.value = true 
}

function openEdit(u)   { 
  selected.value = u;    
  formDialog.value = true 
}

function openDelete(u) { 
  selected.value = u;    
  deleteDialog.value = true 
}

function openBlock(u)  { 
  selected.value = u;    
  blockDialog.value = true 
}

const roles = computed(() => {
  return ['admin', 'tester', 'customer']
});

async function onSaved({ form, user }) {
  try {
    if (user) {
      const { data } = await api.put(`/admin/users/${user.id}`, form)
      const i = users.value.findIndex(u => u.id === data.id)
      if (i !== -1) users.value[i] = data
    }
    else {
      const { data } = await api.post('/admin/users', form)
      // Show the new (or restored) user right away, without a full reload.
      users.value = [data, ...users.value.filter(u => u.id !== data.id)]
    }
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Save failed.'
  }
}

async function doBlock() {
  blocking.value = true
  try {
    await api.patch(`/admin/users/${selected.value.id}/block`)
    await loadUsers()
    blockDialog.value = false
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Action failed.'
  }
  finally {
    blocking.value = false
  }
}

async function doDelete() {
  deleting.value = true
  try {
    await api.delete(`/admin/users/${selected.value.id}`)
    users.value = users.value.filter(u => u.id !== selected.value.id)
    deleteDialog.value = false
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Delete failed.'
  }
  finally {
    deleting.value = false
  }
}

onMounted(loadUsers)
</script>

<style src="./UsersView.css" scoped></style>
