<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const token = computed(() => route.query.token as string ?? '')

const newPassword = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const success = ref(false)

async function handleReset() {
  if (newPassword.value !== confirmPassword.value) {
    error.value = 'Las contraseñas no coinciden.'
    return
  }
  loading.value = true
  error.value = ''
  try {
    await $fetch('/api/auth/reset-password', {
      method: 'POST',
      body: { token: token.value, newPassword: newPassword.value }
    })
    success.value = true
  } catch (e: any) {
    error.value = e.data?.message ?? 'Error al cambiar la contraseña.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg,#fdf4ff,#fff9f0)">
    <div class="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
      <div class="text-center mb-6">
        <span class="text-5xl">🔐</span>
        <h1 class="text-2xl font-black mt-2" style="color:#7c3aed">Nueva Contraseña</h1>
        <p class="text-gray-500 text-sm mt-1">Trazo & Dato IA</p>
      </div>

      <!-- Sin token -->
      <div v-if="!token" class="text-center space-y-4">
        <div class="bg-red-50 border border-red-200 rounded-xl p-4">
          <p class="text-red-700 text-sm font-bold">Enlace inválido</p>
          <p class="text-red-600 text-xs mt-1">Este enlace no contiene un token de recuperación.</p>
        </div>
        <NuxtLink to="/auth/recuperar"
          class="block w-full text-center py-3 rounded-xl font-bold text-white"
          style="background:linear-gradient(135deg,#7c3aed,#db2877)">
          Solicitar nuevo enlace
        </NuxtLink>
      </div>

      <!-- Éxito -->
      <div v-else-if="success" class="text-center space-y-4">
        <div class="bg-green-50 border border-green-200 rounded-xl p-5">
          <p class="text-4xl mb-2">✅</p>
          <p class="text-green-700 font-black">¡Contraseña actualizada!</p>
          <p class="text-green-600 text-sm mt-1">Ya puedes iniciar sesión con tu nueva contraseña.</p>
        </div>
        <NuxtLink to="/auth/login"
          class="block w-full text-center py-3 rounded-xl font-bold text-white"
          style="background:linear-gradient(135deg,#7c3aed,#db2877)">
          Ir al inicio de sesión
        </NuxtLink>
      </div>

      <!-- Formulario -->
      <form v-else @submit.prevent="handleReset" class="space-y-4">
        <!-- Nueva contraseña -->
        <div class="relative">
          <input v-model="newPassword"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Nueva contraseña (mín. 8 caracteres)"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            required minlength="8" autocomplete="new-password" />
          <button type="button" @click="showPassword = !showPassword"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors p-1">
            <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          </button>
        </div>

        <!-- Confirmar contraseña -->
        <input v-model="confirmPassword"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Confirmar contraseña"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required minlength="8" autocomplete="new-password" />

        <p v-if="error" class="text-red-500 text-sm text-center">{{ error }}</p>

        <button type="submit" :disabled="loading"
          class="w-full py-3 rounded-xl font-bold text-white transition-opacity disabled:opacity-60"
          style="background: linear-gradient(135deg,#7c3aed,#db2877)">
          {{ loading ? 'Actualizando...' : 'Establecer Nueva Contraseña' }}
        </button>
      </form>

      <p v-if="!success" class="text-center text-sm text-gray-400 mt-4">
        <NuxtLink to="/auth/login" class="font-bold" style="color:#7c3aed">← Volver al inicio de sesión</NuxtLink>
      </p>
    </div>
  </div>
</template>
