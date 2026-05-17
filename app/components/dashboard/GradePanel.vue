<script setup lang="ts">
const props = defineProps<{ gradeData: any }>()
const { getLevelInfo } = useMetrics()

const gradeLabels: Record<string, string> = {
  maternal: '🍼 Maternal',
  jardin: '🌸 Jardín',
  transicion: '🎒 Transición'
}

const indicators = ['presion', 'espacio', 'cromatica', 'fluidez', 'cierre']
const indicatorLabels: Record<string, string> = {
  presion: 'Presión', espacio: 'Espacio', cromatica: 'Cromática', fluidez: 'Fluidez', cierre: 'Cierre'
}

const studentsWithData = computed(() => props.gradeData.students.filter((s: any) => s.avgMetrics))

const distribution = computed(() => {
  const counts = { inicial: 0, proceso: 0, logrado: 0 }
  studentsWithData.value.forEach((s: any) => {
    const vals = Object.values(s.avgMetrics as Record<string, number>)
    const avg = vals.reduce((a: number, b: number) => a + b, 0) / vals.length
    const code = getLevelInfo(avg).code as 'inicial' | 'proceso' | 'logrado'
    counts[code]++
  })
  return counts
})

const groupAvg = computed(() => {
  if (!studentsWithData.value.length) return null
  const result: Record<string, number> = {}
  indicators.forEach(k => {
    result[k] = Math.round(
      studentsWithData.value.reduce((a: number, s: any) => a + (s.avgMetrics?.[k] ?? 0), 0) /
      studentsWithData.value.length
    )
  })
  return result
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm p-5 border-l-4" style="border-color:#7c3aed">
    <h3 class="font-black text-lg mb-3" style="color:#7c3aed">
      {{ gradeLabels[gradeData.grade] ?? gradeData.grade }}
    </h3>
    <!-- Distribución de niveles -->
    <div class="flex gap-4 mb-4">
      <div class="text-center">
        <p class="text-2xl font-black text-gray-800">{{ gradeData.students.length }}</p>
        <p class="text-xs text-gray-400">Total</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-black" style="color:#059669">{{ distribution.logrado }}</p>
        <p class="text-xs text-gray-400">Maestros</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-black" style="color:#d97706">{{ distribution.proceso }}</p>
        <p class="text-xs text-gray-400">Creadores</p>
      </div>
      <div class="text-center">
        <p class="text-2xl font-black" style="color:#3b82f6">{{ distribution.inicial }}</p>
        <p class="text-xs text-gray-400">Exploradores</p>
      </div>
    </div>
    <!-- Promedios por indicador -->
    <div v-if="groupAvg" class="space-y-1.5">
      <p class="text-xs font-bold text-gray-500 uppercase">Promedio del grado</p>
      <div v-for="k in indicators" :key="k" class="flex items-center gap-2 text-xs">
        <span class="w-20 text-gray-600">{{ indicatorLabels[k] }}</span>
        <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all"
            :style="{ width: groupAvg[k] + '%', background: getLevelInfo(groupAvg[k]).color }" />
        </div>
        <span class="font-bold w-8 text-right" :style="{ color: getLevelInfo(groupAvg[k]).color }">
          {{ groupAvg[k] }}%
        </span>
      </div>
    </div>
    <p v-else class="text-xs text-gray-400 italic">Sin sesiones registradas aún</p>
  </div>
</template>
