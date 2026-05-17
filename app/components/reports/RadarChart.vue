<script setup lang="ts">
import type { DrawingMetrics } from '~/types'

const props = defineProps<{ metrics: DrawingMetrics }>()
const { getLevelInfo } = useMetrics()

const CX = 150, CY = 145, R = 110
const keys: Array<keyof DrawingMetrics> = ['presion', 'espacio', 'cromatica', 'fluidez', 'cierre']
const labels = ['Presión', 'Espacio', 'Cromática', 'Fluidez', 'Cierre']

function polar(idx: number, pct: number) {
  const angle = (idx / 5) * 2 * Math.PI - Math.PI / 2
  const r = R * pct / 100
  return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle) }
}

function gridPoints(pct: number): string {
  return keys.map((_, i) => { const p = polar(i, pct); return `${p.x},${p.y}` }).join(' ')
}

const dataPolygon = computed(() =>
  keys.map((k, i) => { const p = polar(i, props.metrics[k]); return `${p.x},${p.y}` }).join(' ')
)
const dots = computed(() => keys.map((k, i) => ({
  ...polar(i, props.metrics[k]),
  val: props.metrics[k],
  color: getLevelInfo(props.metrics[k]).color
})))
const labelPoints = computed(() => labels.map((label, i) => ({ ...polar(i, 128), label })))
</script>

<template>
  <svg viewBox="0 0 300 290" class="w-full max-w-xs mx-auto">
    <!-- Grid -->
    <polygon v-for="pct in [25, 50, 75, 100]" :key="pct"
      :points="gridPoints(pct)" fill="none" stroke="#e5e7eb" stroke-width="1" />
    <!-- Ejes -->
    <line v-for="(k, i) in keys" :key="k"
      :x1="CX" :y1="CY" :x2="polar(i, 100).x" :y2="polar(i, 100).y"
      stroke="#e5e7eb" stroke-width="1" />
    <!-- Datos -->
    <polygon :points="dataPolygon" fill="rgba(124,58,237,0.2)" stroke="#7c3aed" stroke-width="2" />
    <!-- Puntos -->
    <circle v-for="(d, i) in dots" :key="i" :cx="d.x" :cy="d.y" r="5"
      :fill="d.color" stroke="white" stroke-width="2" />
    <!-- Etiquetas -->
    <text v-for="lp in labelPoints" :key="lp.label" :x="lp.x" :y="lp.y"
      text-anchor="middle" font-size="11" font-weight="700" fill="#374151">
      {{ lp.label }}
    </text>
  </svg>
</template>
