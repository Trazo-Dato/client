<!-- app/pages/actividades/trazo/[studentId].vue -->
<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Misión Cohete — Trazo IA' })

const route = useRoute()
const auth = useAuthStore()
const studentsStore = useStudentsStore()
const { strokes, colsUsed, initCanvas, destroyCanvas, onDown, onMove, onUp, clearCanvas, getCanvasBase64 } = useDrawingCanvas()

const studentId = route.params.studentId as string

type Phase = 'apertura' | 'ejecucion' | 'andamiaje' | 'retroalimentacion' | 'cierre'
const phase = ref<Phase>('apertura')
const andamiajeShown = ref(false)
const reportLoading = ref(false)
const report = ref<any>(null)
const sessionStart = ref(Date.now())

const canvasEl = ref<HTMLCanvasElement | null>(null)

onMounted(async () => {
  if (!studentsStore.students.length) await studentsStore.fetchAll(auth.token)
})

onUnmounted(() => destroyCanvas())

const student = computed(() => studentsStore.students.find((s: any) => s._id === studentId))

// ── Expresiones del personaje ──
type Expression = 'atento' | 'explicando' | 'importante' | 'celebrando' | 'cierre'
const expressionMap: Record<Phase, Expression> = {
  apertura: 'atento',
  ejecucion: 'explicando',
  andamiaje: 'importante',
  retroalimentacion: 'celebrando',
  cierre: 'cierre',
}
const expression = computed<Expression>(() => expressionMap[phase.value])

const expressionEmoji: Record<Expression, string> = {
  atento: '👀',
  explicando: '💬',
  importante: '😮',
  celebrando: '🎉',
  cierre: '😊',
}

// ── Mensajes del agente (≤15 palabras, lenguaje niño) ──
const studentFirstName = computed(() => student.value?.name?.split(' ')[0] ?? 'Amigo')

const agentMessages: Record<Phase, string> = {
  apertura: `¡Hola! Soy Trazo. 🚀 Hoy ayudaremos al cohete a llegar a la luna. ¿Empezamos?`,
  ejecucion: `✏️ ¡Mira la línea de puntos! Síguela sin levantar tu lápiz mágico. ¡Tú puedes!`,
  andamiaje: `¡Uy! 🚀 El cohete se movió. ¿Puedes ir más despacio en la curva? ¡Inténtalo!`,
  retroalimentacion: `🌟 ¡INCREÍBLE! ¡Llegaste a la luna! Tu trazo fue muy firme y seguro hoy. ¡Bravo!`,
  cierre: `💾 ¡He guardado tu avance para que tu profe lo vea! ¡Mañana haremos más! 🎉`,
}

// ── Botones de acción por fase ──
const actionConfig: Record<Phase, { label: string; color: string }> = {
  apertura: { label: '¡Sí, quiero! 🚀', color: '#7c3aed' },
  ejecucion: { label: '✓ ¡Terminé! 🌙', color: '#db2877' },
  andamiaje: { label: '¡Lo intento de nuevo! ✏️', color: '#f97316' },
  retroalimentacion: { label: 'Ver mi reporte 📊', color: '#059669' },
  cierre: { label: '← Volver a actividades', color: '#6b7280' },
}

// ── Canvas init ──
watch(phase, async (p) => {
  if (p === 'ejecucion') {
    await nextTick()
    if (canvasEl.value) {
      initCanvas(canvasEl.value)
      drawGuidePath()
    }
  }
  if (p === 'andamiaje') {
    clearCanvas()
    await nextTick()
    if (canvasEl.value) drawGuidePath()
  }
})

function drawGuidePath() {
  const canvas = canvasEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')!
  const w = canvas.width, h = canvas.height

  ctx.save()
  ctx.setLineDash([14, 10])
  ctx.lineDashOffset = 0
  ctx.strokeStyle = 'rgba(124,58,237,0.35)'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(w * 0.1, h * 0.82)
  ctx.bezierCurveTo(w * 0.3, h * 0.5, w * 0.65, h * 0.35, w * 0.88, h * 0.1)
  ctx.stroke()
  ctx.restore()

  // Rocket at start
  ctx.font = `${Math.round(h * 0.1)}px serif`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.fillText('🚀', w * 0.07, h * 0.87)

  // Moon at end
  ctx.fillText('🌙', w * 0.91, h * 0.09)
  ctx.textBaseline = 'alphabetic'
}

// ── Detect erratic strokes → andamiaje ──
watch(() => strokes.value.length, (n) => {
  if (phase.value !== 'ejecucion' || andamiajeShown.value || n < 3) return
  const recent = strokes.value[strokes.value.length - 1]
  if (!recent || recent.pts.length < 4) return
  let dirChanges = 0
  for (let i = 2; i < recent.pts.length; i++) {
    const dx1 = recent.pts[i - 1].x - recent.pts[i - 2].x
    const dy1 = recent.pts[i - 1].y - recent.pts[i - 2].y
    const dx2 = recent.pts[i].x - recent.pts[i - 1].x
    const dy2 = recent.pts[i].y - recent.pts[i - 1].y
    const mag = Math.hypot(dx1, dy1) * Math.hypot(dx2, dy2)
    if (mag > 0 && (dx1 * dx2 + dy1 * dy2) / mag < -0.5) dirChanges++
  }
  if (dirChanges / recent.pts.length > 0.18) {
    andamiajeShown.value = true
    phase.value = 'andamiaje'
  }
})

// ── Live metrics calculation ──
function calcLiveMetrics() {
  if (!canvasEl.value || !strokes.value.length) {
    return { presion: 50, espacio: 50, cromatica: 20, fluidez: 50, cierre: 30 }
  }
  const nonErase = strokes.value.filter((s: any) => s.col !== '#fff')
  if (!nonErase.length) return { presion: 50, espacio: 50, cromatica: 20, fluidez: 50, cierre: 30 }

  const allPts = nonErase.flatMap((s: any) => s.pts)
  const avgPr = allPts.reduce((a: number, p: any) => a + (p.pr ?? 0.5), 0) / allPts.length
  const presion = Math.min(100, Math.max(15, Math.round(avgPr * 80)))

  const w = canvasEl.value.width, h = canvasEl.value.height
  const gs = 6, cw = Math.floor(w / gs), ch = Math.floor(h / gs)
  let occ = 0
  const img = canvasEl.value.getContext('2d')!.getImageData(0, 0, w, h)
  for (let r = 0; r < gs; r++) for (let c = 0; c < gs; c++) {
    let hit = false
    for (let py = r * ch; py < (r + 1) * ch && !hit; py++)
      for (let px = c * cw; px < (c + 1) * cw && !hit; px++) {
        const i = (py * w + px) * 4
        if (img.data[i] < 235 || img.data[i + 1] < 235 || img.data[i + 2] < 235) hit = true
      }
    if (hit) occ++
  }
  const espacio = Math.round(occ / (gs * gs) * 100)

  let fsum = 0, fcnt = 0
  nonErase.filter((s: any) => s.pts.length >= 4).forEach((s: any) => {
    const pts = s.pts
    let plen = 0
    for (let i = 1; i < pts.length; i++) plen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
    const dd = Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y)
    let dc2 = 0
    for (let i = 2; i < pts.length; i++) {
      const dx1 = pts[i - 1].x - pts[i - 2].x, dy1 = pts[i - 1].y - pts[i - 2].y
      const dx2 = pts[i].x - pts[i - 1].x, dy2 = pts[i].y - pts[i - 1].y
      const mg = Math.hypot(dx1, dy1) * Math.hypot(dx2, dy2)
      if (mg > 0 && (dx1 * dx2 + dy1 * dy2) / mg < -0.35) dc2++
    }
    fsum += plen > 8 ? Math.min(100, (dd / plen) * 65 + Math.max(0, (0.12 - dc2 / pts.length) * 400)) : 40
    fcnt++
  })
  const fluidez = fcnt ? Math.min(100, Math.max(0, Math.round(fsum / fcnt))) : 0

  return {
    presion,
    espacio,
    cromatica: Math.min(100, colsUsed.value.size * 25),
    fluidez,
    cierre: Math.min(100, Math.round(nonErase.length / 5 * 100)),
  }
}

// ── Phase advance ──
async function advance() {
  if (phase.value === 'apertura') {
    phase.value = 'ejecucion'
    sessionStart.value = Date.now()
  } else if (phase.value === 'ejecucion') {
    phase.value = 'retroalimentacion'
  } else if (phase.value === 'andamiaje') {
    phase.value = 'ejecucion'
    await nextTick()
    if (canvasEl.value) drawGuidePath()
  } else if (phase.value === 'retroalimentacion') {
    await generateReport()
    phase.value = 'cierre'
  } else {
    navigateTo('/actividades')
  }
}

async function generateReport() {
  reportLoading.value = true
  try {
    const metrics = calcLiveMetrics()
    const duration = Math.round((Date.now() - sessionStart.value) / 1000)
    report.value = await $fetch('/api/ai/trazo-guide', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId,
        metrics,
        studentAge: student.value?.age ?? 5,
        studentName: student.value?.name ?? 'Estudiante',
        canvasBase64: getCanvasBase64(),
        sessionDuration: duration,
        strokeCount: strokes.value.length,
      }
    })
  } catch { /* demo report fallback handled by server */ } finally {
    reportLoading.value = false
  }
}

// ── Phase steps display ──
const phaseSteps: { id: Phase; label: string }[] = [
  { id: 'apertura', label: 'Apertura' },
  { id: 'ejecucion', label: 'Dibujo' },
  { id: 'andamiaje', label: 'Pista' },
  { id: 'retroalimentacion', label: 'Logro' },
  { id: 'cierre', label: 'Reporte' },
]
const phaseOrder: Phase[] = ['apertura', 'ejecucion', 'andamiaje', 'retroalimentacion', 'cierre']
const currentPhaseIdx = computed(() => phaseOrder.indexOf(phase.value))
</script>

<template>
  <div class="min-h-screen flex flex-col" style="background:linear-gradient(160deg,#fef3c7 0%,#eff6ff 100%)">

    <!-- Header -->
    <div class="bg-white border-b border-purple-100 shadow-sm flex-shrink-0">
      <div class="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
        <NuxtLink to="/actividades" class="text-gray-400 hover:text-purple-600 transition font-bold text-sm">← Actividades</NuxtLink>
        <div class="flex-1 text-center">
          <span class="font-black text-sm" style="color:#7c3aed">🚀 Misión Cohete · {{ student?.name ?? 'Estudiante' }}</span>
        </div>
        <!-- Phase steps -->
        <div class="flex items-center gap-1.5">
          <div v-for="(step, i) in phaseSteps" :key="step.id" class="flex items-center gap-1">
            <div class="flex flex-col items-center">
              <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-all"
                :class="currentPhaseIdx >= i
                  ? 'text-white shadow-md'
                  : 'bg-gray-200 text-gray-400'"
                :style="currentPhaseIdx >= i ? `background:linear-gradient(135deg,#7c3aed,#db2877)` : ''">
                {{ i + 1 }}
              </div>
              <span class="text-xs text-gray-400 mt-0.5 hidden sm:block">{{ step.label }}</span>
            </div>
            <div v-if="i < phaseSteps.length - 1" class="w-4 h-0.5 mb-4 transition-all"
              :class="currentPhaseIdx > i ? 'bg-purple-400' : 'bg-gray-200'" />
          </div>
        </div>
      </div>
    </div>

    <!-- Main content -->
    <div class="flex-1 max-w-5xl mx-auto px-4 py-6 w-full">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

        <!-- ══ Trazo Character Panel ══ -->
        <div class="flex flex-col items-center gap-4">
          <!-- Character: pencil robot -->
          <div class="relative flex flex-col items-center" :class="phase === 'retroalimentacion' ? 'animate-bounce' : ''">

            <!-- Antenna -->
            <div class="flex flex-col items-center mb-0.5">
              <div class="w-2 h-2 rounded-full shadow" style="background:#60a5fa"></div>
              <div class="w-0.5 h-5" style="background:#94a3b8"></div>
            </div>

            <!-- Eraser (pink/red top) -->
            <div class="w-14 h-5 rounded-t-xl" style="background:#ef4444"></div>

            <!-- Metal band -->
            <div class="w-14 h-2.5" style="background:linear-gradient(90deg,#94a3b8,#cbd5e1,#94a3b8)"></div>

            <!-- Yellow upper body -->
            <div class="w-14 h-6" style="background:#fbbf24"></div>

            <!-- Blue face (extends wider than body) -->
            <div class="relative w-24 h-24 rounded-2xl flex flex-col items-center justify-center shadow-xl border-4 border-white"
              style="background:linear-gradient(135deg,#60a5fa,#2563eb); margin: -4px 0; z-index:10">

              <!-- Left arm -->
              <div class="absolute -left-6 top-6 w-8 h-3 rounded-full" style="background:#fbbf24"></div>
              <!-- Right arm (waving on celebrate) -->
              <div class="absolute -right-6 top-6 w-8 h-3 rounded-full transition-transform duration-300"
                :style="phase === 'retroalimentacion' ? 'background:#fbbf24;transform:rotate(-30deg) translateY(-4px)' : 'background:#fbbf24'"
              ></div>

              <!-- Eyes based on expression -->
              <div class="flex gap-3 mb-1">
                <!-- Left eye -->
                <div class="relative w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-inner">
                  <div class="w-2.5 h-2.5 rounded-full" style="background:#1e40af"
                    :class="expression === 'celebrando' ? 'scale-y-50' : ''"></div>
                </div>
                <!-- Right eye — wink on cierre, star on celebrate -->
                <div class="relative w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-inner"
                  :class="expression === 'cierre' ? 'scale-y-50' : ''">
                  <div v-if="expression !== 'cierre'" class="w-2.5 h-2.5 rounded-full" style="background:#1e40af"></div>
                  <div v-else class="text-xs">—</div>
                </div>
              </div>

              <!-- Mouth -->
              <div class="transition-all duration-300"
                :class="{
                  'w-10 h-4 border-b-4 border-white rounded-b-full': expression === 'celebrando' || expression === 'atento' || expression === 'cierre',
                  'w-8 h-3 border-b-2 border-white rounded-b-full': expression === 'explicando',
                  'w-6 h-2 border-2 border-white rounded-full': expression === 'importante',
                }">
              </div>

              <!-- Expression label badge -->
              <div class="absolute -bottom-3 text-xs font-black text-white px-2 py-0.5 rounded-full shadow"
                :style="`background: ${expression === 'importante' ? '#dc2626' : expression === 'celebrando' ? '#059669' : '#1d4ed8'}`">
                {{ expression === 'atento' ? 'Atento' : expression === 'explicando' ? 'Explicando' : expression === 'importante' ? '¡Importante!' : expression === 'celebrando' ? '¡Bravo!' : 'Listo' }}
              </div>
            </div>

            <!-- Yellow lower body -->
            <div class="w-14 h-16" style="background:#fbbf24; margin-top:4px">
              <!-- Chest label -->
              <div class="text-center pt-2">
                <span class="text-xs font-black" style="color:#92400e">TRAZO</span>
              </div>
            </div>

            <!-- Pencil tip (triangle) -->
            <div style="width:0;height:0;border-left:28px solid transparent;border-right:28px solid transparent;border-top:32px solid #fbbf24"></div>
            <!-- Graphite tip -->
            <div style="width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:14px solid #374151"></div>
          </div>

          <!-- Speech bubble -->
          <div class="relative w-full max-w-xs">
            <!-- Bubble pointer -->
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0"
              style="border-left:10px solid transparent;border-right:10px solid transparent;border-bottom:12px solid white"></div>
            <div class="bg-white rounded-2xl shadow-lg p-4 border-2 text-center"
              :style="`border-color: ${expression === 'importante' ? '#fca5a5' : expression === 'celebrando' ? '#86efac' : '#c4b5fd'}`">
              <p class="text-sm font-bold text-gray-700 leading-relaxed">
                {{ agentMessages[phase] }}
              </p>
            </div>
          </div>

          <!-- Action button -->
          <button @click="advance"
            :disabled="reportLoading"
            class="w-full max-w-xs py-3 px-6 rounded-2xl font-black text-white text-sm shadow-lg transition-all hover:shadow-xl hover:scale-105 active:scale-95 disabled:opacity-60"
            :style="`background:linear-gradient(135deg,${actionConfig[phase].color},${actionConfig[phase].color}cc)`">
            <span v-if="reportLoading">⏳ Generando reporte...</span>
            <span v-else>{{ actionConfig[phase].label }}</span>
          </button>

          <!-- Stroke counter (during drawing) -->
          <div v-if="phase === 'ejecucion' || phase === 'andamiaje'"
            class="text-center text-xs text-gray-400 font-bold">
            Trazos: {{ strokes.length }} · ¡Sigue así! ✏️
          </div>
        </div>

        <!-- ══ Canvas / Report Area ══ -->
        <div class="md:col-span-2">

          <!-- Canvas (drawing phases) -->
          <div v-if="phase === 'ejecucion' || phase === 'andamiaje'"
            class="bg-white rounded-3xl shadow-xl overflow-hidden border-4"
            :style="`border-color: ${phase === 'andamiaje' ? '#fca5a5' : '#e9d5ff'}`">
            <!-- Canvas toolbar -->
            <div class="flex items-center gap-2 px-4 py-2 border-b border-gray-100 bg-gray-50">
              <span class="text-xs font-bold text-gray-500">🎨 Tu lienzo mágico</span>
              <div class="ml-auto flex gap-2">
                <button @click="clearCanvas(); drawGuidePath()"
                  class="text-xs text-gray-400 hover:text-red-500 px-2 py-1 rounded-lg border hover:border-red-200 transition font-bold">
                  🗑️ Borrar
                </button>
              </div>
            </div>
            <canvas
              ref="canvasEl"
              :width="800"
              :height="480"
              class="w-full touch-none block"
              style="cursor:crosshair; max-height:420px; object-fit:contain"
              @mousedown="onDown"
              @mousemove="onMove"
              @mouseup="onUp"
              @mouseleave="onUp"
              @touchstart.prevent="onDown"
              @touchmove.prevent="onMove"
              @touchend="onUp"
            />
          </div>

          <!-- Apertura illustration -->
          <div v-if="phase === 'apertura'"
            class="bg-white rounded-3xl shadow-xl p-8 text-center border-4 border-purple-100">
            <div class="text-8xl mb-4 animate-bounce">🚀</div>
            <h2 class="text-2xl font-black mb-2" style="color:#7c3aed">¡Misión Cohete!</h2>
            <p class="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
              Sigue la línea de puntos con tu lápiz mágico para llevar el cohete hasta la luna.
              ¡Trazo te guiará en cada paso!
            </p>
            <div class="flex justify-center gap-6 text-center">
              <div>
                <div class="text-4xl mb-1">🚀</div>
                <p class="text-xs text-gray-400">Salida</p>
              </div>
              <div class="flex items-center">
                <div class="flex gap-1">
                  <div v-for="i in 5" :key="i" class="w-2 h-2 rounded-full" style="background:#7c3aed; opacity:0.5"></div>
                </div>
              </div>
              <div>
                <div class="text-4xl mb-1">🌙</div>
                <p class="text-xs text-gray-400">¡Meta!</p>
              </div>
            </div>
            <div class="mt-6 grid grid-cols-3 gap-3 text-xs">
              <div class="bg-purple-50 rounded-xl p-3">
                <div class="text-2xl mb-1">✏️</div>
                <p class="text-purple-700 font-bold">Sigue la línea</p>
              </div>
              <div class="bg-pink-50 rounded-xl p-3">
                <div class="text-2xl mb-1">🎯</div>
                <p class="text-pink-700 font-bold">Sin levantar</p>
              </div>
              <div class="bg-yellow-50 rounded-xl p-3">
                <div class="text-2xl mb-1">⭐</div>
                <p class="text-yellow-700 font-bold">¡Gana logros!</p>
              </div>
            </div>
          </div>

          <!-- Retroalimentación celebration -->
          <div v-if="phase === 'retroalimentacion'"
            class="bg-white rounded-3xl shadow-xl p-8 text-center border-4 border-green-200">
            <div class="text-8xl mb-3">🌙</div>
            <h2 class="text-3xl font-black mb-2" style="color:#059669">¡Llegaste a la luna!</h2>
            <p class="text-gray-500 mb-4">{{ student?.name }} completó la Misión Cohete con {{ strokes.length }} trazos</p>
            <div class="flex justify-center gap-4 mb-6">
              <div v-for="star in 3" :key="star" class="text-4xl animate-bounce" :style="`animation-delay:${star*0.2}s`">⭐</div>
            </div>
            <div class="bg-green-50 rounded-2xl p-4 text-sm text-green-700 font-bold">
              📊 Haz clic en "Ver mi reporte" para que el docente vea el análisis de Trazo IA
            </div>
          </div>

          <!-- Cierre: Teacher Report -->
          <div v-if="phase === 'cierre'" class="space-y-4">
            <div v-if="reportLoading" class="bg-white rounded-3xl p-8 text-center shadow-xl">
              <div class="text-5xl mb-3 animate-spin">⚙️</div>
              <p class="font-black text-gray-600">Trazo IA está generando el reporte pedagógico...</p>
            </div>

            <div v-else-if="report" class="space-y-4">
              <!-- Header report -->
              <div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,#7c3aed,#db2877)">
                <div class="flex items-center gap-3 mb-2">
                  <span class="text-3xl">{{ report.logro_icono ?? '⭐' }}</span>
                  <div>
                    <p class="font-black text-lg">Reporte Pedagógico · Trazo IA</p>
                    <p class="text-purple-200 text-sm">{{ student?.name }} · Misión Cohete · {{ new Date().toLocaleDateString('es-CO') }}</p>
                  </div>
                </div>
                <div class="bg-white/20 rounded-xl p-3 mt-2">
                  <p class="text-xs font-bold text-purple-200 mb-1">💬 Trazo le dice al niño:</p>
                  <p class="font-bold text-sm">{{ report.mensaje_nino }}</p>
                </div>
                <p class="text-xs text-purple-300 mt-2">Etapa gráfica estimada: <strong class="text-white">{{ report.etapa_grafica_estimada }}</strong></p>
              </div>

              <!-- Tabla pedagógica -->
              <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-purple-100">
                <div class="bg-purple-50 px-5 py-3 border-b border-purple-100">
                  <h3 class="font-black text-gray-800">Valoración Pedagógica por Dimensiones</h3>
                  <p class="text-xs text-gray-400">Para el docente — Marco ROCAS · Trazo IA</p>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-sm">
                    <thead>
                      <tr class="text-xs text-gray-500 uppercase border-b">
                        <th class="py-3 px-4 text-left font-bold w-28">Dimensión</th>
                        <th class="py-3 px-4 text-left font-bold text-green-700">✅ Fortalezas</th>
                        <th class="py-3 px-4 text-left font-bold text-yellow-700">🔧 Áreas de Mejora</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                      <tr v-for="dim in ['psicomotriz','socioafectiva','cognitiva']" :key="dim">
                        <td class="py-3 px-4">
                          <span class="font-black text-xs capitalize px-2 py-1 rounded-full"
                            :style="dim==='psicomotriz' ? 'background:#ede9fe;color:#7c3aed'
                              : dim==='socioafectiva' ? 'background:#fce7f3;color:#db2877'
                              : 'background:#fff7ed;color:#c2410c'">
                            {{ dim === 'psicomotriz' ? '💪 Psicomotriz' : dim === 'socioafectiva' ? '❤️ Socioafectiva' : '🧠 Cognitiva' }}
                          </span>
                        </td>
                        <td class="py-3 px-4 text-gray-600 text-xs leading-relaxed">
                          {{ report.reporte_docente?.fortalezas?.[dim] ?? '—' }}
                        </td>
                        <td class="py-3 px-4 text-gray-600 text-xs leading-relaxed">
                          {{ report.reporte_docente?.areas_mejora?.[dim] ?? '—' }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Alertas -->
              <div v-if="report.reporte_docente?.alertas_intervencion?.length"
                class="bg-orange-50 rounded-2xl p-4 border border-orange-200">
                <p class="font-black text-orange-800 mb-2 text-sm">⚠️ Alertas de Intervención</p>
                <ul class="space-y-1">
                  <li v-for="alerta in report.reporte_docente.alertas_intervencion" :key="alerta"
                    class="text-xs text-orange-700 flex gap-2">
                    <span class="flex-shrink-0">•</span> {{ alerta }}
                  </li>
                </ul>
              </div>

              <!-- Recomendaciones -->
              <div class="bg-blue-50 rounded-2xl p-4 border border-blue-200">
                <p class="font-black text-blue-800 mb-2 text-sm">📋 Recomendaciones para esta semana</p>
                <ol class="space-y-1.5">
                  <li v-for="(rec, i) in report.reporte_docente?.recomendaciones_inmediatas" :key="i"
                    class="text-xs text-blue-700 flex gap-2">
                    <span class="font-black flex-shrink-0">{{ i + 1 }}.</span> {{ rec }}
                  </li>
                </ol>
              </div>

              <!-- Conclusión -->
              <div class="bg-white rounded-2xl p-4 border border-purple-100 shadow-sm">
                <p class="text-xs font-bold text-purple-700 mb-1">🤖 Trazo concluye:</p>
                <p class="text-sm text-gray-600 italic">{{ report.reporte_docente?.conclusion }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
