<script setup lang="ts">
import type { DrawingMetrics } from '~/types'

const emit = defineEmits<{
  'session-ready': [data: { canvasBase64: string; metrics: DrawingMetrics; strokes: number; colorsUsed: number }]
}>()

const { canvasRef, strokes, colsUsed, currentColor, brushSize, texture, tool,
  initCanvas, destroyCanvas, onDown, onMove, onUp, undoLast, clearCanvas, getCanvasBase64 } = useDrawingCanvas()
const { calcMetrics } = useMetrics()

const CANVAS_W = 1200
const CANVAS_H = 680

const liveMetrics = computed<DrawingMetrics>(() =>
  calcMetrics(strokes.value, CANVAS_W, CANVAS_H, colsUsed.value)
)

onMounted(() => {
  if (canvasRef.value) {
    canvasRef.value.width = CANVAS_W
    canvasRef.value.height = CANVAS_H
    initCanvas(canvasRef.value)
  }
})

onUnmounted(() => {
  destroyCanvas()
})

function finishSession() {
  const base64 = getCanvasBase64()
  const metrics = calcMetrics(strokes.value, CANVAS_W, CANVAS_H, colsUsed.value)
  emit('session-ready', {
    canvasBase64: base64,
    metrics,
    strokes: strokes.value.length,
    colorsUsed: colsUsed.value.size
  })
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <!-- Barra de herramientas -->
    <div class="flex flex-wrap items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-purple-100">
      <!-- Colores -->
      <CanvasColorPalette v-model="currentColor" />
      <!-- Tamaño -->
      <div class="flex items-center gap-2">
        <span class="text-xs text-gray-500">Grosor</span>
        <input type="range" v-model="brushSize" min="1" max="20"
          class="w-24 accent-primary" />
        <span class="text-xs font-bold text-primary">{{ brushSize }}px</span>
      </div>
      <!-- Texturas -->
      <div class="flex gap-1">
        <button v-for="t in ['normal','spray','chalk'] as const" :key="t"
          @click="texture = t"
          :class="['px-3 py-1 rounded-full text-xs font-bold border-2 transition-all',
            texture === t ? 'border-primary bg-purple-50 text-primary' : 'border-gray-200 text-gray-500']">
          {{ t === 'normal' ? 'Liso' : t === 'spray' ? 'Spray' : 'Tiza' }}
        </button>
      </div>
      <!-- Herramientas -->
      <div class="flex gap-1 ml-auto">
        <button @click="tool = 'pen'"
          :class="['px-3 py-1 rounded-full text-xs font-bold border-2 transition-all',
            tool === 'pen' ? 'border-primary bg-purple-50 text-primary' : 'border-gray-200 text-gray-500']">
          ✏️ Lápiz
        </button>
        <button @click="tool = 'eraser'"
          :class="['px-3 py-1 rounded-full text-xs font-bold border-2 transition-all',
            tool === 'eraser' ? 'border-red-400 bg-red-50 text-red-600' : 'border-gray-200 text-gray-500']">
          🧹 Borrador
        </button>
        <button @click="undoLast"
          class="px-3 py-1 rounded-full text-xs font-bold border-2 border-gray-200 text-gray-500 hover:border-blue-300 transition-all">
          ↩️ Deshacer
        </button>
        <button @click="clearCanvas"
          class="px-3 py-1 rounded-full text-xs font-bold border-2 border-gray-200 text-gray-500 hover:border-red-300 transition-all">
          🗑️ Limpiar
        </button>
      </div>
    </div>

    <!-- Canvas principal (ancho completo) -->
    <div class="relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-purple-100">
      <canvas
        ref="canvasRef"
        class="block w-full"
        style="touch-action: none; cursor: crosshair; display: block;"
        @mousedown="onDown"
        @mousemove="onMove"
        @mouseup="onUp"
        @mouseleave="onUp"
        @touchstart.prevent="onDown"
        @touchmove.prevent="onMove"
        @touchend="onUp"
      />
    </div>

    <!-- Panel métricas tiempo real (horizontal, debajo del canvas) -->
    <CanvasMetricsPanel :metrics="liveMetrics" :strokes-count="strokes.length" :colors-count="colsUsed.size" />

    <!-- Botón finalizar -->
    <button
      @click="finishSession"
      :disabled="strokes.length === 0"
      class="w-full py-4 rounded-2xl font-black text-lg text-white transition-all disabled:opacity-40"
      style="background: linear-gradient(135deg, #7c3aed, #db2877)">
      ✅ Finalizar Sesión y Analizar con IA
    </button>
  </div>
</template>
