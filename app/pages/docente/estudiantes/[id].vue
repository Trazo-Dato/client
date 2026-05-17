<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const auth = useAuthStore()
const { getLevelInfo } = useMetrics()
const id = route.params.id as string

const student = ref<any>(null)
const sessions = ref<any[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const data = await $fetch<{ student: any; sessions: any[] }>(`/api/students/${id}`, {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    student.value = data.student
    sessions.value = data.sessions
  } finally {
    loading.value = false
  }
})

const lastSession = computed(() => sessions.value[0])
const avgMetrics = computed(() => {
  if (!sessions.value.length) return null
  const keys = ['presion', 'espacio', 'cromatica', 'fluidez', 'cierre']
  const result: Record<string, number> = {}
  keys.forEach(k => {
    result[k] = Math.round(sessions.value.reduce((a, s) => a + (s.metrics?.[k] ?? 0), 0) / sessions.value.length)
  })
  return result
})
</script>

<template>
  <div class="min-h-screen pb-20" style="background:#f8f5ff">
    <div class="bg-white border-b px-6 py-4 flex items-center gap-3 shadow-sm">
      <NuxtLink to="/docente/estudiantes" class="text-gray-400 hover:text-purple-600 transition">← Estudiantes</NuxtLink>
      <div v-if="student" class="flex items-center gap-2">
        <span class="text-2xl">{{ student.avatarEmoji }}</span>
        <h1 class="font-black" style="color:#7c3aed">{{ student.name }}</h1>
      </div>
    </div>

    <div v-if="loading" class="p-8 text-center text-gray-400">Cargando perfil...</div>

    <div v-else-if="student" class="container mx-auto px-4 py-5 max-w-4xl">
      <!-- Header estudiante -->
      <div class="rounded-2xl p-5 text-white mb-5" style="background:linear-gradient(135deg,#7c3aed,#db2877)">
        <div class="flex items-center gap-4">
          <span class="text-5xl">{{ student.avatarEmoji }}</span>
          <div>
            <h2 class="text-xl font-black">{{ student.name }}</h2>
            <p class="text-purple-200 text-sm">{{ student.age }} años · {{ student.grade }} · Grupo {{ student.group }}</p>
            <p class="text-purple-300 text-xs mt-1">{{ sessions.length }} sesiones registradas</p>
          </div>
          <NuxtLink :to="`/laboratorio/${id}`"
            class="ml-auto bg-white font-bold px-4 py-2 rounded-full text-sm hover:shadow-lg transition"
            style="color:#7c3aed">
            🎨 Nueva sesión
          </NuxtLink>
        </div>
      </div>

      <!-- Radar promedio + última sesión -->
      <div v-if="avgMetrics" class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <p class="font-bold text-gray-700 text-sm mb-1">Promedio General</p>
          <ReportsRadarChart :metrics="avgMetrics as any" />
        </div>
        <div v-if="lastSession?.aiReport" class="bg-purple-50 rounded-2xl p-4">
          <p class="font-bold text-purple-800 text-sm mb-2">Último Reporte IA</p>
          <p class="text-xs text-purple-600 font-bold mb-1">{{ lastSession.aiReport.etapa_lowenfeld }}</p>
          <p class="text-xs text-gray-600 leading-relaxed">{{ lastSession.aiReport.resumen_ejecutivo }}</p>
          <div class="mt-3">
            <p class="text-xs font-bold text-green-700 mb-1">Plan semanal:</p>
            <ol class="text-xs text-gray-600 space-y-0.5">
              <li v-for="(act, i) in lastSession.aiReport.plan_mejora_semanal" :key="i">
                {{ ['L','M','X','J','V'][i] }}: {{ act }}
              </li>
            </ol>
          </div>
        </div>
      </div>

      <!-- Historial de sesiones -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div class="p-4 border-b border-gray-100">
          <h3 class="font-black text-gray-800">Historial de Sesiones</h3>
        </div>
        <div v-if="!sessions.length" class="p-6 text-center text-gray-400 text-sm">
          Sin sesiones registradas. Haz clic en "Nueva sesión" para comenzar.
        </div>
        <div v-else class="divide-y divide-gray-100">
          <div v-for="session in sessions" :key="session._id" class="p-4 flex items-center gap-4">
            <div class="text-center w-20 flex-shrink-0">
              <p class="text-xs text-gray-400">{{ new Date(session.createdAt).toLocaleDateString('es-CO') }}</p>
              <p class="text-xs font-bold text-gray-600">{{ session.prompt }}</p>
              <p class="text-xs text-gray-400">{{ session.strokes }} trazos</p>
            </div>
            <div class="flex-1 grid grid-cols-5 gap-1">
              <div v-for="k in ['presion','espacio','cromatica','fluidez','cierre']" :key="k" class="text-center">
                <p class="text-xs text-gray-400 capitalize">{{ k.slice(0,4) }}</p>
                <p class="text-sm font-bold"
                  :style="{ color: getLevelInfo(session.metrics?.[k] ?? 0).color }">
                  {{ session.metrics?.[k] ?? 0 }}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
