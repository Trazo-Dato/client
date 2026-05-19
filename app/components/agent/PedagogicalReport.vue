<script setup lang="ts">
defineProps<{
  report: any
}>()
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="bg-purple-50 p-4 border-b border-purple-100 flex items-center justify-between">
      <div>
        <h3 class="font-black text-purple-900 flex items-center gap-2">
          <span class="text-xl">📊</span> Valoración Pedagógica
        </h3>
        <p class="text-xs text-purple-600 mt-1 font-bold">
          Etapa estimada: {{ report.etapa_grafica_estimada || report.etapa_lowenfeld }}
        </p>
      </div>
      <div class="text-3xl">{{ report.logro_icono || '⭐' }}</div>
    </div>

    <div class="p-4 space-y-6">
      <!-- Tabla de Dimensiones -->
      <div>
        <h4 class="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Análisis por Dimensiones</h4>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-gray-50 text-gray-500 font-bold">
              <tr>
                <th class="px-4 py-2 rounded-tl-lg">Dimensión</th>
                <th class="px-4 py-2">Fortalezas</th>
                <th class="px-4 py-2 rounded-tr-lg">Áreas de Mejora</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr class="hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-bold text-blue-700">Psicomotriz</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.fortalezas?.psicomotriz || report.dimensiones?.psicomotriz }}</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.areas_mejora?.psicomotriz || 'Continuar explorando el control motor.' }}</td>
              </tr>
              <tr class="hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-bold text-pink-700">Socioafectiva</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.fortalezas?.socioafectiva || report.dimensiones?.socioemocional }}</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.areas_mejora?.socioafectiva || 'Fomentar la confianza creativa.' }}</td>
              </tr>
              <tr class="hover:bg-gray-50 transition">
                <td class="px-4 py-3 font-bold text-amber-700">Cognitiva</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.fortalezas?.cognitiva || report.dimensiones?.cognitiva }}</td>
                <td class="px-4 py-3 text-gray-600">{{ report.reporte_docente?.areas_mejora?.cognitiva || 'Fortalecer la planificación visual.' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Alertas de Intervención -->
      <div v-if="report.reporte_docente?.alertas_intervencion?.length" class="bg-red-50 border border-red-100 rounded-xl p-4">
        <h4 class="font-bold text-red-800 text-sm mb-2 flex items-center gap-2">
          <span>⚠️</span> Alertas de Intervención
        </h4>
        <ul class="list-disc list-inside text-red-700 text-sm space-y-1">
          <li v-for="alerta in report.reporte_docente.alertas_intervencion" :key="alerta">{{ alerta }}</li>
        </ul>
      </div>

      <!-- Estrategias y Recomendaciones -->
      <div class="bg-green-50 border border-green-100 rounded-xl p-4">
        <h4 class="font-bold text-green-800 text-sm mb-2 flex items-center gap-2">
          <span>💡</span> Estrategias Sugeridas
        </h4>
        <ul class="list-disc list-inside text-green-700 text-sm space-y-1">
          <li v-for="rec in (report.reporte_docente?.recomendaciones_inmediatas || report.plan_mejora_semanal)" :key="rec">
            {{ rec }}
          </li>
        </ul>
      </div>
      
      <div v-if="report.reporte_docente?.conclusion" class="text-sm text-gray-500 italic text-center px-4">
        "{{ report.reporte_docente.conclusion }}"
      </div>
    </div>
  </div>
</template>
