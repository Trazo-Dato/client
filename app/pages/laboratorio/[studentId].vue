<!-- app/pages/laboratorio/[studentId].vue -->
<script setup lang="ts">
import type { DrawingMetrics, PedagogicalReport } from '~/types'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const auth = useAuthStore()
const studentId = route.params.studentId as string

const student = ref<any>(null)
const selectedPrompt = ref('libre')
const aiLoading = ref(false)
const report = ref<PedagogicalReport | null>(null)
const showReport = ref(false)
const sessionError = ref('')
const loadError = ref('')

// Tab mode: 'dibujar' | 'cargar'
const activeTab = ref<'dibujar' | 'cargar'>('dibujar')

// Image upload state
const uploadedFile = ref<File | null>(null)
const uploadedPreview = ref('')
const uploadLoading = ref(false)
const uploadError = ref('')
const fileInputRef = ref<HTMLInputElement | null>(null)

const prompts = [
  { id: 'libre', emoji: '✏️', label: 'Libre' },
  { id: 'arbol', emoji: '🌳', label: 'Árbol' },
  { id: 'casa', emoji: '🏠', label: 'Casa' },
  { id: 'carro', emoji: '🚗', label: 'Carro' },
  { id: 'persona', emoji: '🧒', label: 'Persona' },
  { id: 'sol', emoji: '☀️', label: 'Sol' },
  { id: 'pez', emoji: '🐟', label: 'Pez' },
  { id: 'mariposa', emoji: '🦋', label: 'Mariposa' },
  { id: 'montanas', emoji: '⛰️', label: 'Montañas' },
]

function indicatorKey(nombre: string): string {
  const map: Record<string, string> = {
    'Presión de Trazo': 'presion',
    'Ocupación del Espacio': 'espacio',
    'Riqueza Cromática': 'cromatica',
    'Fluidez del Trazo': 'fluidez',
    'Cierre de Formas': 'cierre',
  }
  return map[nombre] ?? nombre.toLowerCase()
}

onMounted(async () => {
  try {
    const data = await $fetch<{ student: any; sessions: any[] }>(`/api/students/${studentId}`, {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    student.value = data.student
  } catch (e: any) {
    loadError.value = e.data?.message ?? 'No se pudo cargar el estudiante'
  }
})

async function handleSessionReady({ canvasBase64, metrics, strokes, colorsUsed }: {
  canvasBase64: string; metrics: DrawingMetrics; strokes: number; colorsUsed: number
}) {
  aiLoading.value = true
  sessionError.value = ''
  try {
    const aiReport = await $fetch<PedagogicalReport>('/api/ai/analyze', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { studentId, metrics, prompt: selectedPrompt.value, canvasBase64 }
    })
    report.value = aiReport

    await $fetch('/api/sessions', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { studentId, prompt: selectedPrompt.value, canvasBase64, metrics, aiReport, strokes, colorsUsed, duration: 0 }
    })
    showReport.value = true
  } catch (e: any) {
    sessionError.value = e.data?.message ?? 'Error al analizar la sesión'
  } finally {
    aiLoading.value = false
  }
}

// ── Image upload ──────────────────────────────────────────────────────────────

function onFileSelected(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    uploadError.value = 'Solo se aceptan imágenes (JPG, PNG, etc.)'
    return
  }
  uploadedFile.value = file
  uploadError.value = ''
  const reader = new FileReader()
  reader.onload = ev => { uploadedPreview.value = ev.target?.result as string }
  reader.readAsDataURL(file)
}

function convertImageToPng(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      resolve(canvas.toDataURL('image/png'))
    }
    img.src = dataUrl
  })
}

async function analyzeUploadedImage() {
  if (!uploadedPreview.value) return
  uploadLoading.value = true
  uploadError.value = ''
  try {
    const pngBase64 = await convertImageToPng(uploadedPreview.value)
    // Use neutral baseline metrics — Gemini will analyze the image visually
    const defaultMetrics: DrawingMetrics = { presion: 50, espacio: 50, cromatica: 50, fluidez: 50, cierre: 50 }

    const aiReport = await $fetch<PedagogicalReport>('/api/ai/analyze', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { studentId, metrics: defaultMetrics, prompt: 'imagen_cargada', canvasBase64: pngBase64 }
    })
    report.value = aiReport

    await $fetch('/api/sessions', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId, prompt: 'imagen_cargada', canvasBase64: pngBase64,
        metrics: defaultMetrics, aiReport, strokes: 0, colorsUsed: 0, duration: 0
      }
    })
    showReport.value = true
  } catch (e: any) {
    uploadError.value = e.data?.message ?? 'Error al analizar la imagen'
  } finally {
    uploadLoading.value = false
  }
}

function resetUpload() {
  uploadedFile.value = null
  uploadedPreview.value = ''
  uploadError.value = ''
  if (fileInputRef.value) fileInputRef.value.value = ''
}
</script>

<template>
  <div class="min-h-screen pb-20" style="background: linear-gradient(160deg,#fdf4ff,#fff9f0)">
    <!-- Header -->
    <div class="sticky top-0 z-30 bg-white border-b border-purple-100 px-4 py-3 flex items-center gap-3 shadow-sm">
      <NuxtLink to="/docente" class="text-gray-400 hover:text-primary transition-colors">← Volver</NuxtLink>
      <div v-if="student" class="flex items-center gap-2">
        <span class="text-xl">{{ student.avatarEmoji }}</span>
        <div>
          <p class="font-black text-sm" style="color:#7c3aed">{{ student.name }}</p>
          <p class="text-xs text-gray-400">{{ student.grade }} · Grupo {{ student.group }}</p>
        </div>
      </div>
      <div class="ml-auto text-xs text-gray-400 italic">Trazo & Dato IA</div>
    </div>

    <div class="container mx-auto px-4 py-5 max-w-5xl">
      <!-- Error de carga -->
      <div v-if="loadError" class="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm my-4 flex items-center gap-3">
        <span>⚠️</span> {{ loadError }}
        <NuxtLink to="/docente" class="ml-auto text-red-600 font-bold hover:underline">Volver al dashboard</NuxtLink>
      </div>

      <!-- Tabs: Dibujar / Cargar imagen -->
      <div v-if="!showReport" class="flex gap-2 mb-5 bg-white rounded-2xl p-1.5 shadow-sm border border-purple-100 w-fit">
        <button @click="activeTab = 'dibujar'"
          :class="['px-5 py-2 rounded-xl text-sm font-black transition-all',
            activeTab === 'dibujar' ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-700']"
          :style="activeTab === 'dibujar' ? 'background:linear-gradient(135deg,#7c3aed,#db2877)' : ''">
          ✏️ Dibujar
        </button>
        <button @click="activeTab = 'cargar'"
          :class="['px-5 py-2 rounded-xl text-sm font-black transition-all',
            activeTab === 'cargar' ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-700']"
          :style="activeTab === 'cargar' ? 'background:linear-gradient(135deg,#7c3aed,#db2877)' : ''">
          📷 Cargar Imagen
        </button>
      </div>

      <!-- ── TAB: DIBUJAR ── -->
      <template v-if="activeTab === 'dibujar' && !showReport">
        <!-- Selector de propuesta -->
        <div class="mb-4">
          <p class="text-xs font-bold text-gray-500 uppercase mb-2">Propuesta de dibujo</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="p in prompts" :key="p.id"
              @click="selectedPrompt = p.id"
              :class="['px-3 py-1.5 rounded-full text-sm font-bold border-2 transition-all',
                selectedPrompt === p.id
                  ? 'border-purple-500 text-white scale-105'
                  : 'border-gray-200 text-gray-600 bg-white hover:border-purple-300']"
              :style="selectedPrompt === p.id ? 'background:linear-gradient(135deg,#7c3aed,#db2877)' : ''">
              {{ p.emoji }} {{ p.label }}
            </button>
          </div>
          <p v-if="selectedPrompt !== 'libre'" class="text-xs text-purple-500 mt-1.5 italic">
            💡 La guía semitransparente aparece en el lienzo como referencia para el estudiante.
          </p>
        </div>

        <!-- Canvas principal -->
        <div class="relative">
          <CanvasDrawingCanvas @session-ready="handleSessionReady" />
          <CanvasGuideOverlay :prompt="selectedPrompt" :visible="true" />
        </div>
      </template>

      <!-- ── TAB: CARGAR IMAGEN ── -->
      <template v-if="activeTab === 'cargar' && !showReport">
        <div class="bg-white rounded-2xl shadow-sm border border-purple-100 p-6">
          <div class="text-center mb-6">
            <span class="text-5xl">📷</span>
            <h2 class="text-xl font-black mt-2" style="color:#7c3aed">Cargar Dibujo para Análisis</h2>
            <p class="text-sm text-gray-500 mt-1">
              Sube una foto del dibujo hecho a mano de <strong>{{ student?.name }}</strong>.
              Dante analizará la imagen con visión artificial.
            </p>
          </div>

          <!-- Drop zone / file input -->
          <div v-if="!uploadedPreview"
            class="border-2 border-dashed border-purple-200 rounded-2xl p-10 text-center hover:border-purple-400 transition-colors cursor-pointer"
            @click="fileInputRef?.click()">
            <span class="text-4xl block mb-3">🖼️</span>
            <p class="font-bold text-gray-600">Haz clic para seleccionar una imagen</p>
            <p class="text-sm text-gray-400 mt-1">JPG, PNG, WEBP · Máx. 10 MB</p>
            <input ref="fileInputRef" type="file" accept="image/*" class="hidden" @change="onFileSelected" />
          </div>

          <!-- Preview + acciones -->
          <div v-else class="space-y-4">
            <div class="relative rounded-2xl overflow-hidden border-2 border-purple-200 bg-gray-50">
              <img :src="uploadedPreview" alt="Dibujo a analizar"
                class="w-full max-h-96 object-contain" />
              <button @click="resetUpload"
                class="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-600 rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-md transition">
                ✕
              </button>
            </div>
            <div class="flex items-center gap-2 bg-purple-50 rounded-xl p-3">
              <span class="text-purple-600">📁</span>
              <span class="text-sm text-gray-700 font-medium truncate">{{ uploadedFile?.name }}</span>
            </div>
            <p class="text-xs text-gray-500 text-center">
              🤖 Dante usará visión artificial para estimar los indicadores grafomotores a partir de esta imagen.
            </p>
          </div>

          <p v-if="uploadError" class="text-red-500 text-sm text-center mt-3">{{ uploadError }}</p>

          <button v-if="uploadedPreview"
            @click="analyzeUploadedImage"
            :disabled="uploadLoading"
            class="w-full mt-4 py-4 rounded-2xl font-black text-lg text-white transition-all disabled:opacity-50"
            style="background: linear-gradient(135deg, #7c3aed, #db2877)">
            {{ uploadLoading ? 'Dante está analizando la imagen...' : '🤖 Analizar con Dante IA' }}
          </button>
        </div>
      </template>

      <!-- Overlay cargando IA -->
      <div v-if="aiLoading || uploadLoading" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-2xl p-8 text-center shadow-2xl max-w-xs">
          <div class="text-5xl mb-3 animate-bounce">🤖</div>
          <p class="font-black text-purple-700 text-lg">Dante está analizando...</p>
          <p class="text-gray-500 text-sm mt-2">
            {{ uploadLoading ? 'Interpretando la imagen con visión IA' : `Interpretando los trazos de ${student?.name}` }}
          </p>
        </div>
      </div>

      <!-- Error de sesión -->
      <div v-if="sessionError" class="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm my-4">
        {{ sessionError }}
      </div>

      <!-- Reporte pedagógico -->
      <div v-if="showReport && report">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-black" style="color:#7c3aed">Reporte de {{ student?.name }}</h2>
          <button @click="showReport = false; report = null; resetUpload()"
            class="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg">
            ← Nueva sesión
          </button>
        </div>
        <ReportsPedagogicalReport
          :report="report"
          :metrics="report.indicadores.reduce((acc, ind) => ({ ...acc, [indicatorKey(ind.nombre)]: ind.valor }), {} as any)"
          :student-name="student?.name ?? ''"
        />
      </div>
    </div>
  </div>
</template>
