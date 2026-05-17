<script setup lang="ts">
import type { DrawingMetrics, PedagogicalReport } from '~/types'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const auth = useAuthStore()
const studentId = route.params.studentId as string

const student = ref<any>(null)
const selectedPrompt = ref('libre')
const aiLoading = ref(false)
const report = ref<PedagogicalReport | null>(null)
const showReport = ref(false)
const sessionError = ref('')

const prompts = [
  { id: 'libre', emoji: '✏️', label: 'Libre' },
  { id: 'arbol', emoji: '🌳', label: 'Árbol' },
  { id: 'casa', emoji: '🏠', label: 'Casa' },
  { id: 'carro', emoji: '🚗', label: 'Carro' },
  { id: 'persona', emoji: '🧒', label: 'Persona' },
  { id: 'sol', emoji: '☀️', label: 'Sol' },
  { id: 'pez', emoji: '🐟', label: 'Pez' },
  { id: 'mariposa', emoji: '🦋', label: 'Mariposa' },
  { id: 'montanas', emoji: '⛰️', label: 'Montañas' },
]

// Helper para mapear nombre del indicador a clave de DrawingMetrics
function indicatorKey(nombre: string): string {
  const map: Record<string, string> = {
    'Presión de Trazo': 'presion',
    'Ocupación del Espacio': 'espacio',
    'Riqueza Cromática': 'cromatica',
    'Fluidez del Trazo': 'fluidez',
    'Cierre de Formas': 'cierre',
  }
  return map[nombre] ?? nombre.toLowerCase()
}

onMounted(async () => {
  try {
    const data = await $fetch<{ student: any; sessions: any[] }>(`/api/students/${studentId}`, {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    student.value = data.student
  } catch {
    await navigateTo('/docente')
  }
})

async function handleSessionReady({ canvasBase64, metrics, strokes, colorsUsed }: {
  canvasBase64: string; metrics: DrawingMetrics; strokes: number; colorsUsed: number
}) {
  aiLoading.value = true
  sessionError.value = ''
  try {
    // 1. Analizar con Gemini
    const aiReport = await $fetch<PedagogicalReport>('/api/ai/analyze', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { studentId, metrics, prompt: selectedPrompt.value, canvasBase64 }
    })
    report.value = aiReport

    // 2. Guardar sesión en MongoDB
    await $fetch('/api/sessions', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId,
        prompt: selectedPrompt.value,
        canvasBase64,
        metrics,
        aiReport,
        strokes,
        colorsUsed,
        duration: 0
      }
    })
    showReport.value = true
  } catch (e: any) {
    sessionError.value = e.data?.message ?? 'Error al analizar la sesión'
  } finally {
    aiLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen pb-20" style="background: linear-gradient(160deg,#fdf4ff,#fff9f0)">
    <!-- Header -->
    <div class="sticky top-0 z-30 bg-white border-b border-purple-100 px-4 py-3 flex items-center gap-3 shadow-sm">
      <NuxtLink to="/docente" class="text-gray-400 hover:text-primary transition-colors">← Volver</NuxtLink>
      <div v-if="student" class="flex items-center gap-2">
        <span class="text-xl">{{ student.avatarEmoji }}</span>
        <div>
          <p class="font-black text-sm" style="color:#7c3aed">{{ student.name }}</p>
          <p class="text-xs text-gray-400">{{ student.grade }} · Grupo {{ student.group }}</p>
        </div>
      </div>
      <div class="ml-auto text-xs text-gray-400 italic">Trazo & Dato IA</div>
    </div>

    <div class="container mx-auto px-4 py-5 max-w-5xl">
      <!-- Selector de propuesta -->
      <div v-if="!showReport" class="mb-4">
        <p class="text-xs font-bold text-gray-500 uppercase mb-2">Propuesta de dibujo</p>
        <div class="flex flex-wrap gap-2">
          <button v-for="p in prompts" :key="p.id"
            @click="selectedPrompt = p.id"
            :class="['px-3 py-1.5 rounded-full text-sm font-bold border-2 transition-all',
              selectedPrompt === p.id
                ? 'border-purple-500 text-white scale-105'
                : 'border-gray-200 text-gray-600 bg-white hover:border-purple-300']"
            :style="selectedPrompt === p.id ? 'background:linear-gradient(135deg,#7c3aed,#db2777)' : ''">
            {{ p.emoji }} {{ p.label }}
          </button>
        </div>
      </div>

      <!-- Canvas principal -->
      <div v-if="!showReport">
        <CanvasDrawingCanvas @session-ready="handleSessionReady" />
      </div>

      <!-- Overlay cargando IA -->
      <div v-if="aiLoading" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-2xl p-8 text-center shadow-2xl max-w-xs">
          <div class="text-5xl mb-3 animate-bounce">🤖</div>
          <p class="font-black text-purple-700 text-lg">Dante está analizando...</p>
          <p class="text-gray-500 text-sm mt-2">Interpretando los trazos de {{ student?.name }}</p>
        </div>
      </div>

      <!-- Error -->
      <div v-if="sessionError" class="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm my-4">
        {{ sessionError }}
      </div>

      <!-- Reporte pedagógico -->
      <div v-if="showReport && report">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-black" style="color:#7c3aed">Reporte de {{ student?.name }}</h2>
          <button @click="showReport = false; report = null"
            class="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg">
            ← Nueva sesión
          </button>
        </div>
        <ReportsPedagogicalReport
          :report="report"
          :metrics="report.indicadores.reduce((acc, ind) => ({ ...acc, [indicatorKey(ind.nombre)]: ind.valor }), {} as any)"
          :student-name="student?.name ?? ''"
        />
      </div>
    </div>
  </div>
</template>
