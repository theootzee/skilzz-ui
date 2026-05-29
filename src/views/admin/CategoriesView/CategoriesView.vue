<template src="./CategoriesView.html"></template>

<script setup>
import { ref, onMounted }        from 'vue'
import { useCategoryStore }      from '@/stores/category'
import PageHeader                from '@/components/shared/PageHeader/PageHeader.vue'
import ConfirmDialog             from '@/components/shared/ConfirmDialog/ConfirmDialog.vue'
import CategoryTable             from '@/components/categories/CategoryTable/CategoryTable.vue'
import CategoryFormDialog        from '@/components/categories/CategoryFormDialog/CategoryFormDialog.vue'

const categoryStore = useCategoryStore()
const error = ref('')
const selected = ref(null)
const formDialog = ref(false)
const deleteDialog = ref(false)
const deleting = ref(false)

function openCreate()    { selected.value = null; formDialog.value = true }
function openEdit(cat)   { selected.value = cat;  formDialog.value = true }
function openDelete(cat) { selected.value = cat;  deleteDialog.value = true }

async function onSaved({ form, category }) {
  try {
    category
      ? await categoryStore.updateCategory(category.id, form)
      : await categoryStore.createCategory(form)
    await categoryStore.fetchCategories()
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Save failed.'
  }
}

async function doDelete() {
  deleting.value = true
  try {
    await categoryStore.deleteCategory(selected.value.id)
    deleteDialog.value = false
  }
  catch (e) {
    error.value = e.response?.data?.message || 'Delete failed.'
  }
  finally {
    deleting.value = false
  }
}

onMounted(() => categoryStore.fetchCategories())
</script>
