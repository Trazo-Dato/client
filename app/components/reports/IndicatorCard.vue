<script setup lang="ts">
import type { IndicatorReport } from '~/types'

const props = defineProps<{ indicator: IndicatorReport }>()
const { getLevelInfo } = useMetrics()
const level = computed(() => getLevelInfo(props.indicator.valor))
</script>

<template>
  <div class="rounded-2xl p-4 border-2" :style="{ background: level.bg, borderColor: level.color }">
    <div class="flex items-center justify-between mb-2">
      <h3 class="font-bold text-gray-800 text-sm">{{ indicator.nombre }}</h3>
      <span class="text-xs font-bold px-2 py-1 rounded-full text-white" :style="{ background: level.color }">
        {{ indicator.nivel }}
      </span>
    </div>
    <!-- Barra de valor -->
    <div class="h-2 bg-white rounded-full mb-3 overflow-hidden">
      <div class="h-full rounded-full transition-all duration-700"
        :style="{ width: indicator.valor + '%', background: level.color }" />
    </div>

    <!-- Valoración de Dante -->
    <div class="bg-white/70 rounded-xl p-2.5 mb-2 border-l-3" :style="{ borderLeftColor: level.color, borderLeftWidth: '3px' }">
      <p class="text-xs font-bold text-gray-500 mb-0.5">🤖 Dante observó:</p>
      <p class="text-xs text-gray-600 leading-relaxed">{{ indicator.descripcion_pedagogica }}</p>
    </div>

    <div class="bg-white rounded-xl p-2.5 space-y-1.5">
      <div class="flex gap-1.5 items-start">
        <span class="text-green-600 flex-shrink-0 text-xs font-black mt-0.5">✨ Fortaleza:</span>
        <p class="text-xs text-green-700">{{ indicator.fortaleza }}</p>
      </div>
      <div class="flex gap-1.5 items-start border-t border-gray-100 pt-1.5">
        <span class="text-purple-600 flex-shrink-0 text-xs font-black mt-0.5">🎯 Dante sugiere:</span>
        <p class="text-xs text-purple-700">{{ indicator.actividad_andamiaje }}</p>
      </div>
    </div>
  </div>
</template>
