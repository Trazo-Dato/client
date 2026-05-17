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
    <p class="text-xs text-gray-600 mb-3 leading-relaxed">{{ indicator.descripcion_pedagogica }}</p>
    <div class="bg-white rounded-xl p-2.5 space-y-1">
      <p class="text-xs font-bold text-green-700">✨ {{ indicator.fortaleza }}</p>
      <p class="text-xs text-purple-700">🎯 {{ indicator.actividad_andamiaje }}</p>
    </div>
  </div>
</template>
