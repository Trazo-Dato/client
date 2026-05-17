export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()
  auth.initFromStorage()
  if (!auth.isAuthenticated) {
    return navigateTo('/auth/login')
  }
})
