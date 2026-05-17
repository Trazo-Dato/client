<script setup lang="ts">
import type { PedagogicalReport, DrawingMetrics } from '~/types'

const props = defineProps<{
  report: PedagogicalReport
  metrics: DrawingMetrics
  studentName: string
}>()

const dayLabels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']

function printReport() {
  window.print()
}
</script>

<template>
  <div class="space-y-5 print:space-y-4">
    <!-- Encabezado -->
    <div class="rounded-2xl p-5 text-white" style="background: linear-gradient(135deg,#7c3aed,#db2777)">
      <h2 class="text-xl font-black mb-1">Reporte Pedagógico Grafomotor</h2>
      <p class="text-purple-200 text-sm">{{ studentName }} · {{ report.etapa_lowenfeld }}</p>
      <p class="mt-2 text-sm text-purple-100">{{ report.resumen_ejecutivo }}</p>
    </div>

    <!-- Radar + Tres dimensiones -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <ReportsRadarChart :metrics="props.metrics" />
      </div>
      <div class="bg-purple-50 rounded-2xl p-4 space-y-2">
        <h3 class="font-bold text-purple-800 text-sm mb-3">Tres Dimensiones del Desarrollo</h3>
        <div v-for="(text, dim) in report.dimensiones" :key="dim" class="bg-white rounded-xl p-3">
          <p class="text-xs font-black text-purple-700 uppercase mb-1">{{ dim }}</p>
          <p class="text-xs text-gray-600 leading-relaxed">{{ text }}</p>
        </div>
      </div>
    </div>

    <!-- Indicadores -->
    <div>
      <h3 class="font-black text-gray-800 mb-3">Análisis por Indicador</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <ReportsIndicatorCard v-for="ind in report.indicadores" :key="ind.nombre" :indicator="ind" />
      </div>
    </div>

    <!-- Plan semanal -->
    <div class="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
      <h3 class="font-bold text-green-800 mb-3">📅 Plan de Mejora Semanal</h3>
      <ol class="space-y-2">
        <li v-for="(act, i) in report.plan_mejora_semanal" :key="i" class="flex gap-2 text-sm text-gray-700">
          <span class="font-black text-green-600 w-8 flex-shrink-0">{{ dayLabels[i] }}:</span>
          <span>{{ act }}</span>
        </li>
      </ol>
    </div>

    <!-- Mensaje al niño -->
    <div class="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 text-center">
      <p class="text-2xl mb-2">🎉</p>
      <p class="text-xs font-bold text-yellow-700 uppercase mb-1">Mensaje para {{ studentName }}</p>
      <p class="text-base text-gray-800 font-semibold">{{ report.mensaje_para_el_nino }}</p>
    </div>

    <!-- Nota ética -->
    <div class="bg-blue-50 border border-blue-200 rounded-xl p-3 flex gap-2">
      <span class="text-blue-600 flex-shrink-0">🛡️</span>
      <p class="text-xs text-blue-700 leading-relaxed">{{ report.nota_etica }}</p>
    </div>

    <!-- Exportar PDF -->
    <button @click="printReport"
      class="w-full py-3 rounded-xl font-bold text-white print:hidden"
      style="background: linear-gradient(135deg,#7c3aed,#db2777)">
      📄 Exportar Reporte PDF
    </button>
  </div>
</template>
