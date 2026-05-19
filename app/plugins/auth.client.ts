// app/plugins/auth.client.ts
export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  auth.initFromStorage()
})
