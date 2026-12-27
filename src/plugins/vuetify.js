import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Restore the user's saved theme preference (defaults to light).
const savedTheme = localStorage.getItem('theme') === 'dark' ? 'skilzzDark' : 'skilzz'

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: savedTheme,
    themes: {
      skilzz: {
        dark: false,
        colors: {
          primary: '#4f46e5',
          secondary: '#64748b',
          success: '#22c55e',
          warning: '#f59e0b',
          error: '#ef4444',
          info: '#3b82f6',
          surface: '#ffffff',
          background:'#f0f4f8',
        },
      },
      skilzzDark: {
        dark: true,
        colors: {
          primary: '#818cf8',
          secondary: '#94a3b8',
          success: '#4ade80',
          warning: '#fbbf24',
          error: '#f87171',
          info: '#60a5fa',
          surface: '#1e293b',
          background: '#0f172a',
        },
      },
    },
  },
})
