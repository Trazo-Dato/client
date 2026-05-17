<script setup lang="ts">
definePageMeta({ layout: false })

const auth = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleRegister() {
  loading.value = true
  error.value = ''
  try {
    await auth.register(email.value, password.value, name.value)
    await navigateTo('/docente')
  } catch (e: any) {
    error.value = e.data?.message ?? 'Error al crear la cuenta.'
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
        <h1 class="text-2xl font-black mt-2" style="color:#7c3aed">Crear Cuenta Docente</h1>
        <p class="text-gray-500 text-sm mt-1">George's Noble School</p>
      </div>
      <form @submit.prevent="handleRegister" class="space-y-4">
        <input v-model="name" type="text" placeholder="Nombre completo"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required />
        <input v-model="email" type="email" placeholder="Correo electrónico"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required autocomplete="email" />
        <input v-model="password" type="password" placeholder="Contraseña (mín. 8 caracteres)"
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          required minlength="8" autocomplete="new-password" />
        <p v-if="error" class="text-red-500 text-sm text-center">{{ error }}</p>
        <button type="submit" :disabled="loading"
          class="w-full py-3 rounded-xl font-bold text-white transition-opacity disabled:opacity-60"
          style="background: linear-gradient(135deg,#7c3aed,#db2777)">
          {{ loading ? 'Creando cuenta...' : 'Crear Cuenta' }}
        </button>
      </form>
      <p class="text-center text-sm text-gray-400 mt-4">
        ¿Ya tienes cuenta?
        <NuxtLink to="/auth/login" class="font-bold" style="color:#7c3aed">Iniciar sesión</NuxtLink>
      </p>
    </div>
  </div>
</template>
