<script setup lang="ts">
definePageMeta({ layout: false })

const email = ref('')
const loading = ref(false)
const error = ref('')
const resetToken = ref('')
const resetLink = ref('')

async function handleRequest() {
  loading.value = true
  error.value = ''
  try {
    const res = await $fetch<{ ok: boolean; token: string | null }>('/api/auth/reset-request', {
      method: 'POST',
      body: { email: email.value }
    })
    if (res.token) {
      resetToken.value = res.token
      resetLink.value = `${window.location.origin}/auth/nueva-password?token=${res.token}`
    } else {
      // Email not found — show same success UI to avoid enumeration
      resetToken.value = 'no-encontrado'
    }
  } catch (e: any) {
    error.value = e.data?.message ?? 'Error de conexión. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}

function copyLink() {
  navigator.clipboard.writeText(resetLink.value)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center" style="background: linear-gradient(135deg,#fdf4ff,#fff9f0)">
    <div class="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
      <div class="text-center mb-6">
        <span class="text-5xl">🔑</span>
        <h1 class="text-2xl font-black mt-2" style="color:#7c3aed">Recuperar Contraseña</h1>
        <p class="text-gray-500 text-sm mt-1">Trazo & Dato IA · Panel Docente</p>
      </div>

      <!-- Formulario -->
      <form v-if="!resetToken" @submit.prevent="handleRequest" class="space-y-4">
        <p class="text-sm text-gray-600 text-center">
          Ingresa tu correo registrado. Recibirás un enlace de recuperación.
        </p>
        <input v-model="email" type="email" placeholder="Correo electrónico"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required autocomplete="email" />
        <p v-if="error" class="text-red-500 text-sm text-center">{{ error }}</p>
        <button type="submit" :disabled="loading"
          class="w-full py-3 rounded-xl font-bold text-white transition-opacity disabled:opacity-60"
          style="background: linear-gradient(135deg,#7c3aed,#db2877)">
          {{ loading ? 'Generando enlace...' : 'Generar Enlace de Recuperación' }}
        </button>
      </form>

      <!-- Resultado: email no encontrado -->
      <div v-else-if="resetToken === 'no-encontrado'" class="text-center space-y-4">
        <div class="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p class="text-yellow-700 text-sm font-bold">Correo no registrado</p>
          <p class="text-yellow-600 text-xs mt-1">No encontramos una cuenta con ese correo.</p>
        </div>
        <button @click="resetToken = ''"
          class="w-full py-2.5 rounded-xl border-2 border-purple-200 text-purple-700 font-bold text-sm hover:bg-purple-50">
          Intentar con otro correo
        </button>
      </div>

      <!-- Resultado: enlace generado -->
      <div v-else class="space-y-4">
        <div class="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <p class="text-green-700 font-black text-sm">¡Enlace generado!</p>
          <p class="text-green-600 text-xs mt-1">
            Usa el enlace a continuación para establecer tu nueva contraseña (válido por 1 hora).
          </p>
        </div>

        <!-- Enlace copiable -->
        <div class="bg-gray-50 rounded-xl p-3 border border-gray-200">
          <p class="text-xs font-bold text-gray-500 mb-1">Enlace de recuperación:</p>
          <p class="text-xs text-purple-700 break-all leading-relaxed font-mono">{{ resetLink }}</p>
        </div>

        <div class="flex gap-2">
          <button @click="copyLink"
            class="flex-1 py-2.5 rounded-xl border-2 border-purple-200 text-purple-700 font-bold text-sm hover:bg-purple-50">
            📋 Copiar enlace
          </button>
          <NuxtLink :to="`/auth/nueva-password?token=${resetToken}`"
            class="flex-1 text-center py-2.5 rounded-xl font-bold text-sm text-white"
            style="background:linear-gradient(135deg,#7c3aed,#db2877)">
            Ir ahora →
          </NuxtLink>
        </div>
      </div>

      <p class="text-center text-sm text-gray-400 mt-4">
        <NuxtLink to="/auth/login" class="font-bold" style="color:#7c3aed">← Volver al inicio de sesión</NuxtLink>
      </p>
    </div>
  </div>
</template>
