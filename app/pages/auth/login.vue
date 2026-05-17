<script setup lang="ts">
definePageMeta({ layout: false })

const auth = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    await navigateTo('/docente')
  } catch (e: any) {
    error.value = e.data?.message ?? 'Error de conexión. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg,#fdf4ff,#fff9f0)">
    <div class="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
      <div class="text-center mb-6">
        <span class="text-6xl">✏️</span>
        <h1 class="text-2xl font-black mt-2" style="color:#7c3aed">Trazo & Dato IA</h1>
        <p class="text-gray-500 text-sm mt-1">Panel Docente</p>
      </div>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <input v-model="email" type="email" placeholder="Correo electrónico"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required autocomplete="email" />
        <input v-model="password" type="password" placeholder="Contraseña"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required autocomplete="current-password" />
        <p v-if="error" class="text-red-500 text-sm text-center">{{ error }}</p>
        <button type="submit" :disabled="loading"
          class="w-full py-3 rounded-xl font-bold text-white transition-opacity disabled:opacity-60"
          style="background: linear-gradient(135deg,#7c3aed,#db2777)">
          {{ loading ? 'Entrando...' : 'Entrar al Dashboard' }}
        </button>
      </form>
      <p class="text-center text-sm text-gray-400 mt-4">
        ¿Sin cuenta?
        <NuxtLink to="/auth/register" class="font-bold" style="color:#7c3aed">Registrarse</NuxtLink>
      </p>
    </div>
  </div>
</template>
