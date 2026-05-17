import { defineStore } from 'pinia'
import type { User } from '~/types'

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
      if (import.meta.client) localStorage.setItem('td_token', data.token)
    },
    async register(email: string, password: string, name: string) {
      const data = await $fetch<{ token: string; user: User }>('/api/auth/register', {
        method: 'POST',
        body: { email, password, name },
      })
      this.token = data.token
      this.user = data.user
      if (import.meta.client) localStorage.setItem('td_token', data.token)
    },
    logout() {
      this.token = ''
      this.user = null
      if (import.meta.client) localStorage.removeItem('td_token')
      navigateTo('/auth/login')
    },
    initFromStorage() {
      if (import.meta.client) {
        const stored = localStorage.getItem('td_token')
        if (stored) this.token = stored
      }
    }
  },
})
