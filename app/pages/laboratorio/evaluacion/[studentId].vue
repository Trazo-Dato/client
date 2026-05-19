<!-- app/pages/laboratorio/evaluacion/[studentId].vue -->
<script setup lang="ts">
import type { DrawingMetrics, PedagogicalReport } from '~/types'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const auth = useAuthStore()
const studentId = route.params.studentId as string

const missions = ref([
  { id: 1, title: 'Líneas Locas', description: 'Dibuja líneas en todas direcciones', badge: '〰️', completed: false },
  { id: 2, title: 'Círculos Mágicos', description: 'Intenta dibujar círculos cerrados', badge: '⭕', completed: false },
  { id: 3, title: 'Arcoíris Feliz', description: 'Usa muchos colores para expresarte', badge: '🌈', completed: false },
  { id: 4, title: 'Mi Figura', description: 'Dibuja una figura que reconozcas', badge: '🧒', completed: false },
])

const activeMission = ref<number | null>(null)
const showFinalReport = ref(false)
const report = ref<PedagogicalReport | null>(null)
const aiLoading = ref(false)
const student = ref<any>(null)

// Accumulate metrics from all completed missions for the final aggregated report
const allMissionMetrics = ref<DrawingMetrics[]>([])

onMounted(async () => {
  try {
    const data = await $fetch<{ student: any; sessions: any[] }>(`/api/students/${studentId}`, {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    student.value = data.student
  } catch { /* silently ignore — page still usable without student name */ }
})

function startMission(id: number) {
  activeMission.value = id
}

async function completeMission({ canvasBase64, metrics, strokes, colorsUsed }: {
  canvasBase64: string; metrics: DrawingMetrics; strokes: number; colorsUsed: number
}) {
  const missionId = activeMission.value!
  activeMission.value = null  // hide canvas immediately for UX

  try {
    await $fetch('/api/sessions', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { studentId, prompt: `mision_${missionId}`, canvasBase64, metrics, strokes, colorsUsed, duration: 0 }
    })
    missions.value[missionId - 1].completed = true
    allMissionMetrics.value.push(metrics)
  } catch {
    activeMission.value = missionId  // restore so teacher can retry
    return
  }

  // When all 4 missions complete, generate final AI report with averaged metrics
  if (missions.value.every(m => m.completed)) {
    aiLoading.value = true
    const keys: (keyof DrawingMetrics)[] = ['presion', 'espacio', 'cromatica', 'fluidez', 'cierre']
    const avgMetrics = keys.reduce((acc, k) => {
      acc[k] = Math.round(allMissionMetrics.value.reduce((s, m) => s + m[k], 0) / allMissionMetrics.value.length)
      return acc
    }, {} as DrawingMetrics)

    try {
      report.value = await $fetch<PedagogicalReport>('/api/ai/analyze', {
        method: 'POST',
        headers: { authorization: `Bearer ${auth.token}` },
        body: { studentId, metrics: avgMetrics, prompt: 'evaluacion_misiones', canvasBase64 }
      })
      showFinalReport.value = true
    } finally {
      aiLoading.value = false
    }
  }
}

const completedCount = computed(() => missions.value.filter(m => m.completed).length)

const reportMetrics = computed(() => {
  if (!report.value) return {} as any
  const keyMap: Record<string, string> = {
    'Presión de Trazo': 'presion', 'Ocupación del Espacio': 'espacio',
    'Riqueza Cromática': 'cromatica', 'Fluidez del Trazo': 'fluidez', 'Cierre de Formas': 'cierre'
  }
  return report.value.indicadores.reduce((acc, ind) => {
    acc[keyMap[ind.nombre] ?? ind.nombre.toLowerCase()] = ind.valor
    return acc
  }, {} as any)
})
</script>

<template>
  <div class="min-h-screen pb-20" style="background: linear-gradient(160deg,#fdf4ff,#fff9f0)">
    <!-- Header -->
    <div class="bg-white border-b border-purple-100 px-4 py-3 flex items-center gap-3 shadow-sm">
      <NuxtLink :to="`/docente/estudiantes/${studentId}`" class="text-gray-400 hover:text-purple-600 transition">← Perfil</NuxtLink>
      <h1 class="font-black" style="color:#7c3aed">🎯 Misiones de Evaluación</h1>
      <span v-if="student" class="text-sm text-gray-500">— {{ student.name }}</span>
    </div>

    <div class="container mx-auto px-4 py-6 max-w-4xl">
      <!-- Progress bar -->
      <div class="flex items-center gap-3 mb-6">
        <div class="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500"
            :style="{ background: 'linear-gradient(90deg,#7c3aed,#db2877)', width: (completedCount / 4 * 100) + '%' }" />
        </div>
        <span class="text-sm font-black" style="color:#7c3aed">{{ completedCount }}/4</span>
      </div>

      <!-- Star badges earned -->
      <div class="flex gap-3 justify-center mb-6">
        <span v-for="m in missions" :key="m.id"
          :class="['text-3xl transition-transform', m.completed ? 'scale-125' : 'opacity-30 grayscale']">
          {{ m.badge }}
        </span>
      </div>

      <!-- Mission grid (when no active mission and no final report) -->
      <div v-if="activeMission === null && !showFinalReport" class="grid grid-cols-2 gap-4">
        <GamificationMissionCard v-for="m in missions" :key="m.id" :mission="m" @start="startMission" />
      </div>

      <!-- Active mission canvas -->
      <div v-if="activeMission !== null">
        <div class="mb-4 p-4 rounded-xl border-2 border-purple-200" style="background:#faf5ff">
          <div class="flex items-center gap-3">
            <span class="text-3xl">{{ missions[activeMission - 1].badge }}</span>
            <div>
              <h2 class="font-black" style="color:#7c3aed">{{ missions[activeMission - 1].title }}</h2>
              <p class="text-sm text-gray-600">{{ missions[activeMission - 1].description }}</p>
            </div>
          </div>
        </div>
        <CanvasDrawingCanvas @session-ready="completeMission" />
      </div>

      <!-- AI Loading overlay -->
      <div v-if="aiLoading" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-2xl p-8 text-center shadow-2xl max-w-sm">
          <div class="text-5xl mb-3 animate-bounce">🏆</div>
          <p class="font-black text-purple-700 text-lg">¡Todas las misiones completas!</p>
          <p class="text-gray-500 text-sm mt-2">Dante está generando el reporte final...</p>
        </div>
      </div>

      <!-- Final report -->
      <div v-if="showFinalReport && report">
        <div class="flex items-center gap-3 mb-4">
          <span class="text-3xl">🏆</span>
          <h2 class="text-xl font-black" style="color:#7c3aed">Reporte Final de Evaluación</h2>
        </div>
        <div class="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-center">
          <p class="text-green-700 font-bold">¡{{ student?.name ?? 'El estudiante' }} completó las 4 misiones! ⭐⭐⭐⭐</p>
        </div>
        <ReportsPedagogicalReport
          :report="report"
          :metrics="reportMetrics"
          :student-name="student?.name ?? ''"
        />
      </div>

      <!-- "All done" — back to dashboard button shown after completing all missions -->
      <div v-if="showFinalReport" class="mt-6 text-center">
        <NuxtLink to="/docente"
          class="inline-block px-6 py-3 rounded-2xl font-black text-white shadow-lg hover:shadow-xl transition"
          style="background:linear-gradient(135deg,#7c3aed,#db2877)">
          📊 Ver Dashboard Docente
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
