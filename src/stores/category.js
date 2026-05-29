import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])

  async function fetchCategories() {
    const { data } = await api.get('/categories')
    categories.value = data.data ?? data
  }

  async function createCategory(payload) {
    const { data } = await api.post('/categories', payload)
    return data.data ?? data
  }

  async function updateCategory(id, payload) {
    const { data } = await api.put(`/categories/${id}`, payload)
    return data.data ?? data
  }

  async function deleteCategory(id) {
    await api.delete(`/categories/${id}`)
    categories.value = categories.value.filter((c) => c.id !== id)
  }

  return { categories, fetchCategories, createCategory, updateCategory, deleteCategory }
})
