<script setup lang="ts">
useHead({ title: 'Trazo & Dato IA — Agente Pedagógico Grafomotor' })

const auth = useAuthStore()

onMounted(() => {
  auth.initFromStorage()
  if (auth.isAuthenticated) navigateTo('/docente')
})
</script>

<template>
  <div class="min-h-screen pb-16" style="background: linear-gradient(160deg,#fdf4ff 0%,#fff9f0 100%)">
    <!-- Hero -->
    <div class="max-w-4xl mx-auto px-4 pt-16 pb-10 text-center">
      <div class="text-8xl mb-4 animate-bounce">✏️</div>
      <h1 class="text-5xl font-black mb-3" style="background:linear-gradient(135deg,#7c3aed,#db2877);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">
        Trazo & Dato IA
      </h1>
      <p class="text-xl text-gray-600 mb-2">Agente Pedagógico Inteligente para Grafomotricidad Infantil</p>
      <p class="text-gray-400 text-sm mb-10">George's Noble School · Universidad de Córdoba · Montería, Colombia</p>

      <!-- Las 3 secciones clave -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <div class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow hover:-translate-y-1 transform duration-200">
          <div class="text-5xl mb-3">📚</div>
          <h3 class="font-black text-lg mb-2" style="color:#7c3aed">Información</h3>
          <p class="text-sm text-gray-500 leading-relaxed mb-4">
            Teoría de grafomotricidad, etapas de Lowenfeld y Derechos Básicos de Aprendizaje del MEN Colombia
          </p>
          <span class="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">OVA 1 + OVA 2</span>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow hover:-translate-y-1 transform duration-200">
          <div class="text-5xl mb-3">🎨</div>
          <h3 class="font-black text-lg mb-2" style="color:#db2877">Laboratorio</h3>
          <p class="text-sm text-gray-500 leading-relaxed mb-4">
            Canvas interactivo con análisis de 5 indicadores grafomotores en tiempo real y feedback de Dante IA
          </p>
          <NuxtLink to="/auth/login"
            class="inline-block text-xs bg-pink-100 text-pink-700 px-3 py-1.5 rounded-full font-bold hover:bg-pink-200 transition">
            Ir al Laboratorio →
          </NuxtLink>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow hover:-translate-y-1 transform duration-200">
          <div class="text-5xl mb-3">📊</div>
          <h3 class="font-black text-lg mb-2" style="color:#f97316">Dashboard Docente</h3>
          <p class="text-sm text-gray-500 leading-relaxed mb-4">
            Análisis multi-grado, reportes pedagógicos generados por IA y planes de mejora semanales personalizados
          </p>
          <NuxtLink to="/auth/login"
            class="inline-block text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-bold hover:bg-orange-200 transition">
            Acceder al Panel →
          </NuxtLink>
        </div>
      </div>

      <!-- Badge IA + botón -->
      <div class="flex flex-col items-center gap-4">
        <div class="inline-flex items-center gap-2 bg-purple-100 px-5 py-2 rounded-full text-sm font-bold" style="color:#7c3aed">
          <span>🤖</span> Potenciado por Google Gemini 1.5 Flash
        </div>
        <NuxtLink to="/auth/login"
          class="px-8 py-3 rounded-2xl font-black text-white text-lg shadow-lg hover:shadow-xl transition"
          style="background:linear-gradient(135deg,#7c3aed,#db2877)">
          Entrar al Sistema →
        </NuxtLink>
      </div>
    </div>

    <!-- Footer de contexto -->
    <div class="max-w-2xl mx-auto px-4 text-center pb-4">
      <p class="text-xs text-gray-400">
        Evidencia 3 · Maestría en Innovación Educativa · Universidad de Córdoba · Mayo 2026<br>
        Autores: Leina López · Alexander Toscano · Samir Rubio
      </p>
    </div>

  </div>
</template>
