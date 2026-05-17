<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const studentsStore = useStudentsStore()

const gradeData = ref<any[]>([])
const insights = ref<any>(null)
const insightsLoading = ref(false)
const insightsError = ref('')

onMounted(async () => {
  await studentsStore.fetchAll(auth.token)
  try {
    gradeData.value = await $fetch<any[]>('/api/grades', {
      headers: { authorization: `Bearer ${auth.token}` }
    })
  } catch { /* continuar sin datos de grado */ }
})

async function generateInsights() {
  insightsLoading.value = true
  insightsError.value = ''
  try {
    const groupSummary = studentsStore.students.map((s: any) => ({
      name: s.name,
      grade: s.grade,
      avgMetrics: s.avgMetrics
    }))
    insights.value = await $fetch('/api/ai/insights', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { groupSummary }
    })
  } catch (e: any) {
    insightsError.value = e.data?.message ?? 'Error al generar insights'
  } finally {
    insightsLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen pb-20" style="background:#f8f5ff">
    <!-- Header -->
    <div class="bg-white border-b border-purple-100 px-6 py-4 flex items-center justify-between shadow-sm">
      <div>
        <h1 class="text-xl font-black" style="color:#7c3aed">Dashboard Pedagógico</h1>
        <p class="text-sm text-gray-400">{{ auth.user?.name }} · George's Noble School</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink to="/docente/estudiantes"
          class="px-4 py-2 rounded-xl text-sm font-bold border-2 border-purple-200 text-purple-700 hover:bg-purple-50 transition">
          👥 Estudiantes
        </NuxtLink>
        <button @click="auth.logout()"
          class="px-4 py-2 rounded-xl text-sm font-bold border-2 border-gray-200 text-gray-500 hover:bg-gray-50 transition">
          Salir
        </button>
      </div>
    </div>

    <div class="container mx-auto px-4 py-6 max-w-6xl">
      <!-- Grados -->
      <div v-if="gradeData.length" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <DashboardGradePanel v-for="g in gradeData" :key="g.grade" :grade-data="g" />
      </div>
      <div v-else-if="!studentsStore.loading" class="bg-white rounded-2xl p-6 text-center text-gray-400 mb-6">
        <p class="text-4xl mb-2">📊</p>
        <p>Aún no hay datos. Registra estudiantes y realiza sesiones de dibujo.</p>
      </div>

      <!-- Panel IA Dante -->
      <div class="bg-purple-50 rounded-2xl p-5 mb-6">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="font-black" style="color:#7c3aed">🤖 Insights del Grupo — Dante IA</h2>
            <p class="text-xs text-gray-400">Análisis pedagógico generado por Gemini 1.5 Flash</p>
          </div>
          <button @click="generateInsights" :disabled="insightsLoading"
            class="px-4 py-2 rounded-xl font-bold text-white text-sm disabled:opacity-50 transition"
            style="background:linear-gradient(135deg,#7c3aed,#db2777)">
            {{ insightsLoading ? '⏳ Analizando...' : '✨ Generar Insights' }}
          </button>
        </div>
        <p v-if="insightsError" class="text-red-500 text-sm">{{ insightsError }}</p>
        <div v-if="insights" class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div class="bg-white rounded-xl p-4">
            <p class="font-bold text-sm text-gray-700 mb-1">📈 Tendencia del grupo</p>
            <p class="text-sm text-gray-600">{{ insights.tendencia_general }}</p>
          </div>
          <div class="bg-white rounded-xl p-4">
            <p class="font-bold text-sm text-green-700 mb-2">✨ Estudiantes destacados</p>
            <ul class="list-disc list-inside text-sm text-gray-600 space-y-0.5">
              <li v-for="s in insights.estudiantes_destacados" :key="s">{{ s }}</li>
            </ul>
          </div>
          <div class="bg-white rounded-xl p-4 md:col-span-2">
            <p class="font-bold text-sm text-purple-700 mb-2">📅 Plan de clase semanal</p>
            <ol class="space-y-1">
              <li v-for="(act, i) in insights.plan_clase_semanal" :key="i"
                class="text-sm text-gray-600">{{ act }}</li>
            </ol>
          </div>
        </div>
      </div>

      <!-- Tabla de estudiantes -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div class="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 class="font-black text-gray-800">Mis Estudiantes</h2>
          <NuxtLink to="/docente/estudiantes"
            class="text-xs font-bold hover:underline" style="color:#7c3aed">Ver todos →</NuxtLink>
        </div>
        <div v-if="studentsStore.loading" class="p-8 text-center text-gray-400">Cargando...</div>
        <table v-else class="w-full">
          <thead class="bg-purple-50">
            <tr>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Estudiante</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Grado</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Grupo</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Nivel</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Sesiones</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Acción</th>
            </tr>
          </thead>
          <tbody>
            <DashboardStudentRow
              v-for="s in studentsStore.students.slice(0, 15)"
              :key="s._id"
              :student="s"
            />
          </tbody>
        </table>
        <div v-if="!studentsStore.loading && !studentsStore.students.length"
          class="p-6 text-center text-gray-400 text-sm">
          No hay estudiantes registrados.
          <NuxtLink to="/docente/estudiantes" class="text-purple-600 font-bold ml-1">Agregar estudiante →</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
