<!-- app/pages/contenidos/ovas/index.vue -->
<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'OVAs — Trazo & Dato IA' })

const auth = useAuthStore()

const ovas = [
  {
    id: 1,
    title: 'El Dibujo como Tecnología',
    subtitle: 'OVA 1 · Fundamentos Teóricos',
    emoji: '🎨',
    color: '#7c3aed',
    bg: '#faf5ff',
    border: '#e9d5ff',
    desc: 'Explora los fundamentos del dibujo infantil como tecnología cognitiva. Incluye conceptos, etapas de Lowenfeld, un laboratorio interactivo de dibujo y actividades de evaluación gamificadas.',
    topics: ['Etapas del dibujo', 'Lowenfeld', 'TIC y dibujo', 'Laboratorio interactivo'],
    tiempo: '30-45 min',
  },
  {
    id: 2,
    title: 'Laboratorio del Dibujo Infantil',
    subtitle: 'OVA 2 · Laboratorio Interactivo',
    emoji: '🧪',
    color: '#db2877',
    bg: '#fff0f6',
    border: '#fbcfe8',
    desc: 'Laboratorio práctico con infografía de métricas grafomotoras, simulador de análisis y evaluación con sistema de puntos y medallas. Ideal para fortalecer el análisis pedagógico del dibujo.',
    topics: ['Métricas grafomotoras', 'Simulador', 'Quiz con puntos', 'Insignias'],
    tiempo: '25-40 min',
  },
  {
    id: 3,
    title: 'OVA Grafomotricidad Completa',
    subtitle: 'OVA 3 · Integración con Trazo & Dato',
    emoji: '🖊️',
    color: '#1b6ca8',
    bg: '#eff6ff',
    border: '#bfdbfe',
    desc: 'OVA completa de grafomotricidad integrada con la plataforma Trazo & Dato. Incluye conceptos, actividad de dibujo digital con guía, evaluación pedagógica y reporte grafomotor.',
    topics: ['Grafomotricidad', 'Dibujo digital', 'Reporte pedagógico', 'DBA MEN Colombia'],
    tiempo: '40-60 min',
  },
]

const progress = ref<any[]>([])

onMounted(async () => {
  try {
    const res = await $fetch<{ progress: any[] }>('/api/ovas/progress', {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    progress.value = res.progress
  } catch { /* no afecta la UI */ }
})

function getProgress(ovaId: number) {
  return progress.value.find(p => p.ovaId === ovaId)
}

function isCompleted(ovaId: number) {
  return !!getProgress(ovaId)?.completedAt
}

function isStarted(ovaId: number) {
  return !!getProgress(ovaId)?.startedAt
}
</script>

<template>
  <div class="min-h-screen pb-20" style="background:linear-gradient(160deg,#fdf4ff,#fff9f0)">
    <div class="container mx-auto px-4 py-8 max-w-5xl">

      <!-- Hero -->
      <div class="rounded-2xl p-8 mb-8 text-white text-center" style="background:linear-gradient(135deg,#7c3aed,#db2877)">
        <div class="text-5xl mb-3">📚</div>
        <h1 class="text-3xl font-black mb-2">Objetos Virtuales de Aprendizaje</h1>
        <p class="text-purple-100 max-w-xl mx-auto">
          Materiales interactivos para formarte en grafomotricidad infantil, metodología Lowenfeld y uso pedagógico de la IA en el aula.
        </p>
        <!-- Progreso global -->
        <div class="mt-5 flex items-center justify-center gap-3">
          <div class="flex gap-2">
            <span v-for="ova in ovas" :key="ova.id"
              :class="['w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 border-white',
                isCompleted(ova.id) ? 'bg-green-400 text-white' : isStarted(ova.id) ? 'bg-yellow-300 text-gray-800' : 'bg-white/20 text-white']">
              {{ isCompleted(ova.id) ? '✓' : ova.id }}
            </span>
          </div>
          <span class="text-sm text-purple-200">
            {{ progress.filter(p => p.completedAt).length }} / {{ ovas.length }} completados
          </span>
        </div>
      </div>

      <!-- Grid de OVAs -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="ova in ovas" :key="ova.id"
          class="rounded-2xl border-2 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          :style="{ background: ova.bg, borderColor: ova.border }">

          <!-- Header de la tarjeta -->
          <div class="p-5 pb-3">
            <div class="flex items-start justify-between mb-3">
              <span class="text-4xl">{{ ova.emoji }}</span>
              <!-- Badge de estado -->
              <span v-if="isCompleted(ova.id)"
                class="text-xs font-black px-2 py-1 rounded-full bg-green-100 text-green-700 border border-green-200">
                ✅ Completado
              </span>
              <span v-else-if="isStarted(ova.id)"
                class="text-xs font-black px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200">
                ⏳ En progreso
              </span>
              <span v-else
                class="text-xs font-black px-2 py-1 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
                No iniciado
              </span>
            </div>
            <p class="text-xs font-bold text-gray-400 mb-1">{{ ova.subtitle }}</p>
            <h3 class="text-lg font-black mb-2" :style="{ color: ova.color }">{{ ova.title }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed">{{ ova.desc }}</p>
          </div>

          <!-- Temas -->
          <div class="px-5 pb-3">
            <div class="flex flex-wrap gap-1 mt-2">
              <span v-for="topic in ova.topics" :key="topic"
                class="text-xs px-2 py-0.5 rounded-full font-bold text-white"
                :style="{ background: ova.color + 'cc' }">
                {{ topic }}
              </span>
            </div>
            <p class="text-xs text-gray-400 mt-2">⏱️ {{ ova.tiempo }}</p>
          </div>

          <!-- Botón -->
          <div class="px-5 pb-5">
            <NuxtLink :to="`/contenidos/ovas/${ova.id}`"
              class="block w-full text-center py-3 rounded-xl font-black text-sm text-white transition-all hover:opacity-90 hover:shadow-md"
              :style="{ background: `linear-gradient(135deg, ${ova.color}, ${ova.color}cc)` }">
              {{ isCompleted(ova.id) ? '🔄 Revisar OVA' : isStarted(ova.id) ? '▶️ Continuar OVA' : '🚀 Iniciar OVA' }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Info pedagógica -->
      <div class="mt-8 bg-white rounded-2xl p-5 border border-purple-100 shadow-sm">
        <h3 class="font-black text-gray-800 mb-3">📌 ¿Para qué sirven los OVAs?</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div class="flex gap-2">
            <span class="text-purple-500 flex-shrink-0">🎯</span>
            <p>Forman al docente en <strong>fundamentos teóricos</strong> de la grafomotricidad y el dibujo infantil.</p>
          </div>
          <div class="flex gap-2">
            <span class="text-pink-500 flex-shrink-0">🤖</span>
            <p>Preparan para <strong>interpretar los reportes</strong> que genera el Agente Pedagógico Dante.</p>
          </div>
          <div class="flex gap-2">
            <span class="text-blue-500 flex-shrink-0">📊</span>
            <p>Tu progreso queda <strong>registrado en la plataforma</strong> para seguimiento académico.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
