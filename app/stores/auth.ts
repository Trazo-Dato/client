import { defineStore } from 'pinia'
import type { User } from '~/types'

const TOKEN_KEY = 'td_token'
const USER_KEY = 'td_user'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 días

function setCookie(name: string, value: string) {
  if (!import.meta.client) return
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
}

function deleteCookie(name: string) {
  if (!import.meta.client) return
  document.cookie = `${name}=; path=/; max-age=0`
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: '' as string,
  }),
  getters: {
    isAuthenticated: (state): boolean => !!state.token,
  },
  actions: {
    async login(email: string, password: string) {
      const data = await $fetch<{ token: string; user: User }>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      this.token = data.token
      this.user = data.user
      this._persist(data.token, data.user)
    },
    async register(email: string, password: string, name: string) {
      const data = await $fetch<{ token: string; user: User }>('/api/auth/register', {
        method: 'POST',
        body: { email, password, name },
      })
      this.token = data.token
      this.user = data.user
      this._persist(data.token, data.user)
    },
    logout() {
      this.token = ''
      this.user = null
      if (import.meta.client) {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(USER_KEY)
        deleteCookie(TOKEN_KEY)
      }
      navigateTo('/auth/login')
    },
    _persist(token: string, user: User) {
      if (!import.meta.client) return
      localStorage.setItem(TOKEN_KEY, token)
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      // Cookie permite que el middleware SSR valide la sesión sin esperar hidratación
      setCookie(TOKEN_KEY, token)
    },
    initFromStorage() {
      if (!import.meta.client) return
      const storedToken = localStorage.getItem(TOKEN_KEY)
      const storedUser = localStorage.getItem(USER_KEY)
      if (storedToken && !this.token) {
        this.token = storedToken
        setCookie(TOKEN_KEY, storedToken) // Renovar cookie
      }
      if (storedUser && !this.user) {
        try { this.user = JSON.parse(storedUser) } catch { /* ignore */ }
      }
    }
  },
})
