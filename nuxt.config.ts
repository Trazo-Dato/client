// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    mongodbUri: process.env.MONGODB_URI,
    geminiApiKey: process.env.GEMINI_API_KEY,
    jwtSecret: process.env.JWT_SECRET,
    public: {
      apiBase: '/api'
    }
  },
  devtools: { enabled: false },
  compatibilityDate: '2025-01-01',
  nitro: {
    preset: 'vercel'
  }
})
