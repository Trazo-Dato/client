import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './app.vue',
    './layouts/**/*.{vue,js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        secondary: '#db2777',
        accent: '#f97316',
        'level-inicial': '#3b82f6',
        'level-proceso': '#d97706',
        'level-logrado': '#059669',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      }
    }
  }
} satisfies Config
