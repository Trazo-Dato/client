<!-- app/app.vue -->
<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()

useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap' }
  ]
})

// El visor de OVAs usa pantalla completa — no muestra navbar ni padding
const isOvaViewer = computed(() => /^\/contenidos\/ovas\/\d+/.test(route.path))

const showNav = computed(() =>
  auth.isAuthenticated &&
  !route.path.startsWith('/auth') &&
  route.path !== '/' &&
  !isOvaViewer.value
)
</script>

<template>
  <div class="font-nunito">
    <ClientOnly>
      <SharedAppNav v-if="showNav" />
    </ClientOnly>
    <div :class="showNav ? 'pt-14' : ''">
      <NuxtPage />
    </div>
    <SharedEthicsBar v-if="!isOvaViewer" />
  </div>
</template>
