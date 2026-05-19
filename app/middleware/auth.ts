export default defineNuxtRouteMiddleware(() => {
  // En servidor: verificar cookie (enviada automáticamente por el navegador)
  if (import.meta.server) {
    const tokenCookie = useCookie('td_token')
    if (!tokenCookie.value) {
      return navigateTo('/auth/login')
    }
    return
  }

  // En cliente: restaurar de localStorage y verificar
  const auth = useAuthStore()
  auth.initFromStorage()
  if (!auth.isAuthenticated) {
    return navigateTo('/auth/login')
  }
})
