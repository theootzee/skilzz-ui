import axios from 'axios'

const api = axios.create({
  baseURL: 'https://skilzz.synergize.co/api',
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Endpoints where a 401 is an expected "wrong credentials" response, not an
// expired session — let the page show its own error instead of redirecting.
const AUTH_ENDPOINTS = ['/login', '/set-password', '/demo', '/contact']

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url ?? ''
    const isAuthCall = AUTH_ENDPOINTS.some((p) => url.includes(p))

    // Only force a logout/redirect when an authenticated session has expired,
    // i.e. a 401 on a normal request that carried a token.
    if (err.response?.status === 401 && !isAuthCall && localStorage.getItem('token')) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  },
)

export default api
