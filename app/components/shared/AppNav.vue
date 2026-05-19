<!-- app/components/shared/AppNav.vue -->
<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()

const links = [
  { to: '/contenidos/ovas', label: 'OVAs', icon: '📚' },
  { to: '/contenidos', label: 'Teoría', icon: '🔬', exact: true },
  { to: '/actividades', label: 'Actividades', icon: '🎮' },
  { to: '/docente/estudiantes', label: 'Estudiantes', icon: '👥' },
  { to: '/docente', label: 'Dashboard', icon: '📊' },
]

function isActive(link: { to: string; exact?: boolean }) {
  if (link.to === '/docente' && route.path === '/docente') return true
  if (link.exact) return route.path === link.to
  if (link.to !== '/docente' && route.path.startsWith(link.to)) return true
  return false
}
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-40 bg-white border-b border-purple-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 h-14 flex items-center gap-3">
      <!-- Brand -->
      <NuxtLink to="/" class="flex items-center gap-2 font-black flex-shrink-0 mr-2" style="color:#7c3aed">
        <span class="text-lg">✏️</span>
        <span class="hidden sm:block text-sm">Trazo & Dato IA</span>
      </NuxtLink>

      <!-- Divider -->
      <div class="w-px h-6 bg-gray-200 flex-shrink-0" />

      <!-- Nav links -->
      <div class="flex items-center gap-1 flex-1 overflow-x-auto">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :class="['px-3 py-1.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap flex-shrink-0',
            isActive(link)
              ? 'text-white'
              : 'text-gray-500 hover:bg-purple-50']"
          :style="isActive(link) ? 'background:linear-gradient(135deg,#7c3aed,#db2877)' : ''">
          {{ link.icon }} {{ link.label }}
        </NuxtLink>
      </div>

      <!-- User info -->
      <div class="flex items-center gap-2 flex-shrink-0">
        <div class="hidden md:flex items-center gap-1.5 bg-purple-50 px-3 py-1 rounded-full">
          <span class="text-xs font-bold" style="color:#7c3aed">{{ auth.user?.name ?? 'Docente' }}</span>
        </div>
        <button
          @click="auth.logout()"
          class="text-xs text-gray-400 hover:text-red-500 px-2 py-1.5 rounded-lg border border-gray-200 hover:border-red-200 transition font-bold">
          Salir
        </button>
      </div>
    </div>
  </nav>
</template>
