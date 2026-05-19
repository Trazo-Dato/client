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
  <div class="bg-purple-50 rounded-xl p-3 border border-purple-100">
    <div class="flex flex-wrap items-center gap-3">
      <!-- Stats rápidas -->
      <div class="flex gap-2 flex-shrink-0">
        <div class="bg-white rounded-lg px-3 py-1.5 text-center min-w-16">
          <p class="text-base font-black text-purple-700">{{ strokesCount }}</p>
          <p class="text-xs text-gray-400">trazos</p>
        </div>
        <div class="bg-white rounded-lg px-3 py-1.5 text-center min-w-16">
          <p class="text-base font-black text-pink-600">{{ colorsCount }}</p>
          <p class="text-xs text-gray-400">colores</p>
        </div>
      </div>

      <div class="w-px h-8 bg-purple-200 hidden sm:block flex-shrink-0" />

      <!-- Indicadores en fila -->
      <div class="flex flex-wrap gap-x-4 gap-y-2 flex-1">
        <div v-for="ind in indicators" :key="ind.key" class="flex items-center gap-1.5 min-w-32">
          <span class="text-sm flex-shrink-0">{{ ind.emoji }}</span>
          <div class="flex-1 min-w-0">
            <div class="flex justify-between text-xs font-bold mb-0.5">
              <span class="text-gray-600 truncate">{{ ind.label }}</span>
              <span class="ml-1 flex-shrink-0" :style="{ color: getLevelInfo(metrics[ind.key]).color }">
                {{ metrics[ind.key] }}%
              </span>
            </div>
            <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :style="{ width: metrics[ind.key] + '%', background: getLevelInfo(metrics[ind.key]).color }"
              />
            </div>
          </div>
        </div>
      </div>

      <p class="text-xs font-black text-purple-700 uppercase tracking-wide flex-shrink-0 hidden md:block">Panel Docente</p>
    </div>
  </div>
</template>
