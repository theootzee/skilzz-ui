import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

function homeForRole(role) {
  if (role === 'superadmin') return { name: 'superadmin.companies' }
  if (role === 'admin')      return { name: 'admin.users' }
  if (role === 'tester')     return { name: 'quizzes' }
  if (role === 'customer')   return { name: 'browse' }
  return { name: 'login' }
}

const routes = [
  // Public marketing site (visible before sign-in)
  {
    path: '/',
    component: () => import('@/components/public/PublicLayout/PublicLayout.vue'),
    meta: { public: true },
    children: [
      { path: '', name: 'home', component: () => import('@/views/public/HomeView/HomeView.vue') },
      { path: 'features', name: 'features', component: () => import('@/views/public/FeaturesView/FeaturesView.vue') },
      { path: 'pricing', name: 'pricing', component: () => import('@/views/public/PricingView/PricingView.vue') },
      { path: 'about', name: 'about', component: () => import('@/views/public/AboutView/AboutView.vue') },
      { path: 'demo', name: 'demo', component: () => import('@/views/public/DemoView/DemoView.vue') },
    ],
  },

  { path: '/login', name: 'login', component: () => import('@/views/auth/LoginView/LoginView.vue'), meta: { guest: true } },
  { path: '/set-password', name: 'set-password', component: () => import('@/views/auth/SetPasswordView/SetPasswordView.vue'), meta: { guest: true } },

  // Platform super-admin — separate login + companies panel
  { path: '/superadmin/login', name: 'superadmin.login', component: () => import('@/views/superadmin/SuperAdminLoginView/SuperAdminLoginView.vue'), meta: { guest: true } },
  { path: '/superadmin/companies', name: 'superadmin.companies', component: () => import('@/views/superadmin/CompaniesView/CompaniesView.vue'), meta: { auth: true, roles: ['superadmin'] } },

  { path: '/admin/users', name: 'admin.users', component: () => import('@/views/admin/UsersView/UsersView.vue'), meta: { auth: true, roles: ['admin'] } },

  { path: '/quizzes', name: 'quizzes', component: () => import('@/views/quiz/QuizListView/QuizListView.vue'), meta: { auth: true, roles: ['tester'] } },
  { path: '/quizzes/:id/edit', name: 'quiz.edit', component: () => import('@/views/quiz/QuizFormView/QuizFormView.vue'), meta: { auth: true, roles: ['tester'] } },
  { path: '/quizzes/:id/results', name: 'quiz.results', component: () => import('@/views/quiz/QuizResultsView/QuizResultsView.vue'), meta: { auth: true, roles: ['tester'] } },
  { path: '/categories', name: 'categories', component: () => import('@/views/admin/CategoriesView/CategoriesView.vue'), meta: { auth: true, roles: ['tester'] } },

  { path: '/browse', name: 'browse', component: () => import('@/views/quiz/QuizListView/QuizListView.vue'), meta: { auth: true, roles: ['customer'] } },
  { path: '/quizzes/:id/take', name: 'quiz.take', component: () => import('@/views/quiz/QuizTakeView/QuizTakeView.vue'), meta: { auth: true, roles: ['customer'] } },
  { path: '/my-results', name: 'my.results', component: () => import('@/views/attempt/MyResultsView/MyResultsView.vue'), meta: { auth: true, roles: ['customer'] } },

  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  // Signed-in users skip the marketing/auth pages and go to their dashboard.
  if ((to.meta.guest || to.meta.public) && auth.isAuthenticated) return homeForRole(auth.user?.role)
  if (to.meta.auth  && !auth.isAuthenticated) return { name: 'login' }
  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) return homeForRole(auth.user?.role)
})

export default router
