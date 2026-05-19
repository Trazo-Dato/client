<!-- app/pages/actividades/index.vue -->
<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Actividades — Trazo & Dato IA' })

const auth = useAuthStore()
const studentsStore = useStudentsStore()

onMounted(async () => {
  if (!studentsStore.students.length) {
    await studentsStore.fetchAll(auth.token)
  }
})

const activityTypes = [
  {
    id: 'libre',
    title: 'Dibujo Libre',
    icon: '✏️',
    color: '#7c3aed',
    bg: '#faf5ff',
    border: '#e9d5ff',
    desc: 'El estudiante dibuja lo que quiera sin restricciones. Mide la expresión espontánea y la riqueza cromática natural.',
    grade: 'Todos los grados',
    tiempo: '10-15 min',
    indicators: ['Presión', 'Espacio', 'Cromática', 'Fluidez'],
    linkFn: (id: string) => `/laboratorio/${id}`,
    badge: null,
  },
  {
    id: 'trazo',
    title: 'Misión Cohete · Trazo IA',
    icon: '🚀',
    color: '#f59e0b',
    bg: '#fffbeb',
    border: '#fde68a',
    desc: 'El agente Trazo guía al niño en 5 fases: apertura, ejecución, andamiaje socrático, retroalimentación y reporte docente. Marco ROCAS.',
    grade: 'Jardín y Transición',
    tiempo: '15-25 min',
    indicators: ['Presión', 'Espacio', 'Fluidez', 'Cierre'],
    linkFn: (id: string) => `/actividades/trazo/${id}`,
    badge: '🤖 Agente IA',
  },
  {
    id: 'misiones',
    title: 'Misiones de Evaluación',
    icon: '🏆',
    color: '#f97316',
    bg: '#fff7ed',
    border: '#fed7aa',
    desc: '4 misiones gamificadas secuenciales: Líneas Locas, Círculos Mágicos, Arcoíris Feliz y Mi Figura. Reporte IA al finalizar.',
    grade: 'Transición (recomendado)',
    tiempo: '20-30 min',
    indicators: ['Todos los indicadores'],
    linkFn: (id: string) => `/laboratorio/evaluacion/${id}`,
    badge: null,
  },
]

const gradeOrder = ['maternal', 'jardin', 'transicion']
const gradeLabels: Record<string, string> = {
  maternal: '🍼 Maternal',
  jardin: '🌸 Jardín',
  transicion: '🎒 Transición',
}

const studentsByGrade = computed(() => {
  const groups: Record<string, any[]> = {}
  for (const s of studentsStore.students) {
    if (!groups[s.grade]) groups[s.grade] = []
    groups[s.grade].push(s)
  }
  return gradeOrder.filter(g => groups[g]?.length).map(g => ({ grade: g, students: groups[g] }))
})
</script>

<template>
  <div class="min-h-screen pb-20" style="background:#f8f5ff">
    <div class="container mx-auto px-4 py-8 max-w-5xl">

      <!-- Hero -->
      <div class="rounded-2xl p-8 mb-8 text-white text-center" style="background:linear-gradient(135deg,#db2877,#f97316)">
        <div class="text-5xl mb-3">🎮</div>
        <h1 class="text-3xl font-black mb-2">Actividades Grafomotoras</h1>
        <p class="text-pink-100 max-w-xl mx-auto">
          Selecciona un tipo de actividad y un estudiante para iniciar una sesión de dibujo con análisis pedagógico automático.
        </p>
      </div>

      <!-- Tipos de actividad -->
      <section class="mb-10">
        <h2 class="text-xl font-black mb-5" style="color:#7c3aed">Tipos de Actividad</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div v-for="act in activityTypes" :key="act.id"
            class="rounded-2xl p-5 border-2 shadow-sm"
            :style="{ background: act.bg, borderColor: act.border }">
            <div class="flex items-start justify-between mb-3">
              <span class="text-4xl">{{ act.icon }}</span>
              <span v-if="act.badge" class="text-xs font-black px-2 py-1 rounded-full text-white"
                :style="{ background: act.color }">{{ act.badge }}</span>
            </div>
            <h3 class="font-black text-lg mb-1" :style="{ color: act.color }">{{ act.title }}</h3>
            <p class="text-sm text-gray-600 leading-relaxed mb-3">{{ act.desc }}</p>
            <div class="space-y-1">
              <p class="text-xs text-gray-500">👥 {{ act.grade }}</p>
              <p class="text-xs text-gray-500">⏱️ {{ act.tiempo }}</p>
              <div class="flex flex-wrap gap-1 mt-2">
                <span v-for="ind in act.indicators" :key="ind"
                  class="text-xs px-2 py-0.5 rounded-full font-bold text-white"
                  :style="{ background: act.color }">{{ ind }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Seleccionar estudiante -->
      <section>
        <h2 class="text-xl font-black mb-2" style="color:#7c3aed">Iniciar Actividad con un Estudiante</h2>
        <p class="text-sm text-gray-500 mb-5">Selecciona un estudiante para abrir el laboratorio de dibujo.</p>

        <div v-if="studentsStore.loading" class="text-center py-8 text-gray-400">Cargando estudiantes...</div>

        <div v-else-if="!studentsStore.students.length"
          class="bg-white rounded-2xl p-8 text-center text-gray-400 border border-dashed border-gray-200">
          <p class="text-4xl mb-2">👥</p>
          <p class="font-bold">No hay estudiantes registrados.</p>
          <NuxtLink to="/docente/estudiantes"
            class="mt-3 inline-block font-bold text-sm hover:underline" style="color:#7c3aed">
            Agregar estudiantes →
          </NuxtLink>
        </div>

        <div v-else class="space-y-6">
          <div v-for="group in studentsByGrade" :key="group.grade">
            <h3 class="font-black text-gray-700 mb-3">{{ gradeLabels[group.grade] }}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div v-for="student in group.students" :key="student._id"
                class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:border-purple-200 transition">
                <div class="flex items-center gap-3 mb-3">
                  <span class="text-3xl">{{ student.avatarEmoji ?? '🎨' }}</span>
                  <div>
                    <p class="font-black text-sm text-gray-800">{{ student.name }}</p>
                    <p class="text-xs text-gray-400">{{ student.age }} años · Grupo {{ student.group }}</p>
                  </div>
                </div>
                <div class="flex flex-col gap-1.5">
                  <NuxtLink :to="`/actividades/trazo/${student._id}`"
                    class="text-center text-xs font-black py-2 rounded-xl text-white transition hover:opacity-90 shadow-sm"
                    style="background:linear-gradient(135deg,#f59e0b,#d97706)">
                    🚀 Misión Cohete · Trazo IA
                  </NuxtLink>
                  <div class="flex gap-1.5">
                    <NuxtLink :to="`/laboratorio/${student._id}`"
                      class="flex-1 text-center text-xs font-bold py-1.5 rounded-xl text-white transition hover:opacity-90"
                      style="background:linear-gradient(135deg,#7c3aed,#db2877)">
                      🎨 Libre
                    </NuxtLink>
                    <NuxtLink :to="`/laboratorio/evaluacion/${student._id}`"
                      class="flex-1 text-center text-xs font-bold py-1.5 rounded-xl border-2 border-orange-300 text-orange-600 hover:bg-orange-50 transition">
                      🏆 Misiones
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>
