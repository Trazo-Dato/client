<script setup lang="ts">
import type { DrawingMetrics } from '~/types'

const props = defineProps<{
  metrics: DrawingMetrics
  strokesCount: number
  colorsCount: number
}>()

const { getLevelInfo } = useMetrics()

const indicators = [
  { key: 'presion' as keyof DrawingMetrics, emoji: '💪', label: 'Presión' },
  { key: 'espacio' as keyof DrawingMetrics, emoji: '🗺️', label: 'Espacio' },
  { key: 'cromatica' as keyof DrawingMetrics, emoji: '🎨', label: 'Cromática' },
  { key: 'fluidez' as keyof DrawingMetrics, emoji: '〰️', label: 'Fluidez' },
  { key: 'cierre' as keyof DrawingMetrics, emoji: '⭕', label: 'Cierre' },
]
</script>

<template>
  <div class="w-48 flex flex-col gap-2 p-3 bg-purple-50 rounded-xl flex-shrink-0">
    <p class="text-xs font-black text-purple-700 uppercase tracking-wide">Panel Docente</p>
    <!-- Stats -->
    <div class="flex gap-2 text-center">
      <div class="flex-1 bg-white rounded-lg p-2">
        <p class="text-lg font-black text-purple-700">{{ strokesCount }}</p>
        <p class="text-xs text-gray-400">trazos</p>
      </div>
      <div class="flex-1 bg-white rounded-lg p-2">
        <p class="text-lg font-black text-pink-600">{{ colorsCount }}</p>
        <p class="text-xs text-gray-400">colores</p>
      </div>
    </div>
    <!-- Indicadores -->
    <div v-for="ind in indicators" :key="ind.key" class="flex items-center gap-1.5">
      <span class="text-base">{{ ind.emoji }}</span>
      <div class="flex-1">
        <div class="flex justify-between text-xs font-bold mb-0.5">
          <span class="text-gray-600">{{ ind.label }}</span>
          <span :style="{ color: getLevelInfo(metrics[ind.key]).color }">{{ metrics[ind.key] }}%</span>
        </div>
        <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-500"
            :style="{
              width: metrics[ind.key] + '%',
              background: getLevelInfo(metrics[ind.key]).color
            }"
          />
        </div>
      </div>
    </div>
  </div>
</template>
