<script setup lang="ts">
definePageMeta({ layout: false })

const auth = useAuthStore()

onMounted(() => {
  auth.initFromStorage()
  if (auth.isAuthenticated) navigateTo('/docente')
})

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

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

        <!-- Campo contraseña con ojito -->
        <div class="relative">
          <input v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Contraseña"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            required autocomplete="current-password" />
          <button type="button" @click="showPassword = !showPassword"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors p-1"
            :title="showPassword ? 'Ocultar contraseña' : 'Ver contraseña'">
            <!-- Ojo abierto -->
            <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <!-- Ojo tachado -->
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          </button>
        </div>

        <div class="flex justify-end">
          <NuxtLink to="/auth/recuperar" class="text-xs font-bold hover:underline" style="color:#7c3aed">
            ¿Olvidaste tu contraseña?
          </NuxtLink>
        </div>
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
