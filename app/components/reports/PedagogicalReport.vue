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

const danteSteps = [
  { icon: '📐', label: 'Capturó', detail: '5 métricas grafomotoras en tiempo real' },
  { icon: '🔍', label: 'Identificó', detail: `etapa ${props.report.etapa_lowenfeld}` },
  { icon: '📊', label: 'Valoró', detail: '3 dimensiones del desarrollo infantil' },
  { icon: '🎯', label: 'Generó', detail: 'plan pedagógico personalizado de 5 días' },
]
</script>

<template>
  <div class="space-y-5 print:space-y-4">

    <!-- ── Dante IA: proceso de análisis ── -->
    <div class="rounded-2xl overflow-hidden border-2 border-purple-200">
      <!-- Header del agente -->
      <div class="flex items-center gap-3 px-5 py-3" style="background:linear-gradient(90deg,#1e1b4b,#4c1d95)">
        <div class="w-9 h-9 rounded-full flex items-center justify-center text-xl bg-purple-800 flex-shrink-0">🤖</div>
        <div>
          <p class="font-black text-white text-sm">Dante · Agente Pedagógico IA</p>
          <p class="text-purple-300 text-xs">Universidad de Córdoba · Trazo & Dato IA</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span class="text-green-400 text-xs font-bold">Análisis completado</span>
        </div>
      </div>
      <!-- Pasos del proceso -->
      <div class="bg-purple-50 px-5 py-4">
        <p class="text-xs font-bold text-purple-600 uppercase tracking-wide mb-3">Proceso de análisis de Dante</p>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div v-for="(step, i) in danteSteps" :key="i"
            class="bg-white rounded-xl p-3 flex flex-col items-center text-center shadow-sm border border-purple-100">
            <span class="text-2xl mb-1">{{ step.icon }}</span>
            <p class="text-xs font-black text-purple-700">{{ step.label }}</p>
            <p class="text-xs text-gray-500 leading-tight mt-0.5">{{ step.detail }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Encabezado del reporte ── -->
    <div class="rounded-2xl p-5 text-white" style="background: linear-gradient(135deg,#7c3aed,#db2877)">
      <h2 class="text-xl font-black mb-1">Reporte Pedagógico Grafomotor</h2>
      <p class="text-purple-200 text-sm">{{ studentName }} · {{ report.etapa_lowenfeld }}</p>
      <div class="mt-3 bg-white/15 rounded-xl p-3">
        <p class="text-xs font-bold text-purple-200 uppercase mb-1">💬 Dante concluye:</p>
        <p class="text-sm text-white leading-relaxed">{{ report.resumen_ejecutivo }}</p>
      </div>
    </div>

    <!-- ── Radar + Tres dimensiones ── -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <p class="text-xs font-bold text-gray-500 uppercase mb-3">Perfil grafomotor medido</p>
        <ReportsRadarChart :metrics="props.metrics" />
      </div>
      <div class="bg-purple-50 rounded-2xl p-4 space-y-2">
        <h3 class="font-bold text-purple-800 text-sm mb-3">
          🔍 Valoración de Dante: 3 dimensiones
        </h3>
        <div v-for="(text, dim) in report.dimensiones" :key="dim" class="bg-white rounded-xl p-3 border-l-4 border-purple-400">
          <p class="text-xs font-black text-purple-700 uppercase mb-1">{{ dim }}</p>
          <p class="text-xs text-gray-600 leading-relaxed">{{ text }}</p>
        </div>
      </div>
    </div>

    <!-- ── Indicadores con aportes de Dante ── -->
    <div>
      <h3 class="font-black text-gray-800 mb-1">Análisis por Indicador</h3>
      <p class="text-xs text-purple-600 mb-3">
        🤖 <span class="font-bold">Dante</span> evaluó cada indicador y propone actividades de andamiaje específicas
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <ReportsIndicatorCard v-for="ind in report.indicadores" :key="ind.nombre" :indicator="ind" />
      </div>
    </div>

    <!-- ── Plan semanal de Dante ── -->
    <div class="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
      <div class="flex items-center gap-2 mb-3">
        <span class="text-xl">🤖</span>
        <div>
          <h3 class="font-bold text-green-800">Plan de Mejora Semanal · por Dante IA</h3>
          <p class="text-xs text-green-600">Actividades secuenciadas para el aula colombiana, alineadas con DBA del MEN</p>
        </div>
      </div>
      <ol class="space-y-2">
        <li v-for="(act, i) in report.plan_mejora_semanal" :key="i"
          class="flex gap-2 text-sm text-gray-700 bg-white rounded-xl p-2.5 border border-green-100">
          <span class="font-black text-green-600 w-8 flex-shrink-0">{{ dayLabels[i] }}:</span>
          <span>{{ act }}</span>
        </li>
      </ol>
    </div>

    <!-- ── Mensaje al niño (de Dante) ── -->
    <div class="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 text-center">
      <div class="flex items-center justify-center gap-2 mb-2">
        <span class="text-2xl">🤖</span>
        <span class="text-xs font-bold text-yellow-700 uppercase">Dante le dice a {{ studentName }}:</span>
      </div>
      <p class="text-base text-gray-800 font-semibold">{{ report.mensaje_para_el_nino }}</p>
    </div>

    <!-- ── Nota ética ── -->
    <div class="bg-blue-50 border border-blue-200 rounded-xl p-3 flex gap-2">
      <span class="text-blue-600 flex-shrink-0">🛡️</span>
      <p class="text-xs text-blue-700 leading-relaxed">
        <span class="font-bold">Nota de Dante:</span> {{ report.nota_etica }}
      </p>
    </div>

    <!-- ── Exportar PDF ── -->
    <button @click="printReport"
      class="w-full py-3 rounded-xl font-bold text-white print:hidden"
      style="background: linear-gradient(135deg,#7c3aed,#db2877)">
      📄 Exportar Reporte PDF
    </button>
  </div>
</template>
