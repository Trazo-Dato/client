<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

definePageMeta({ middleware: 'auth' })
const auth = useAuthStore()

interface HistoryEntry {
  _id: string
  studentName: string
  report: any
  metrics: any
  conversation: { role: string; text: string; timestamp: string }[]
  createdAt: string
}

const history = ref<HistoryEntry[]>([])
const isLoading = ref(true)
const selected = ref<HistoryEntry | null>(null)
const searchQuery = ref('')

const filtered = computed(() =>
  history.value.filter(h =>
    h.studentName.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
)

async function fetchHistory() {
  isLoading.value = true
  try {
    const res = await $fetch<{ history: HistoryEntry[] }>('/api/history', {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    history.value = res.history
  } catch (e) {
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

function formatDate(d: string) {
  return new Date(d).toLocaleString('es-CO', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })
}

onMounted(fetchHistory)
</script>

<template>
  <div class="min-h-screen flex flex-col" style="background:#f8f5ff">
    <!-- Header -->
    <div class="bg-white border-b px-6 py-4 flex items-center gap-4 shadow-sm sticky top-0 z-10">
      <NuxtLink to="/docente" class="text-gray-400 hover:text-purple-600 transition font-bold">← Dashboard</NuxtLink>
      <h1 class="text-xl font-black" style="color:#7c3aed">📋 Historial de Análisis — Lápiz</h1>
    </div>

    <div class="container mx-auto max-w-6xl px-4 py-8 flex gap-6 flex-col lg:flex-row">
      <!-- Lista izquierda -->
      <div class="lg:w-80 flex-shrink-0">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="🔍 Buscar por estudiante..."
          class="w-full mb-4 bg-white border border-purple-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300"
        />

        <div v-if="isLoading" class="text-center py-10 text-gray-400">Cargando historial...</div>
        <div v-else-if="filtered.length === 0" class="text-center py-10 bg-white rounded-2xl border border-dashed border-purple-200">
          <p class="text-3xl mb-2">📭</p>
          <p class="text-gray-500 text-sm">Aún no hay análisis guardados.<br>Realiza una valoración para que aparezca aquí.</p>
        </div>
        <div v-else class="flex flex-col gap-3">
          <button
            v-for="entry in filtered"
            :key="entry._id"
            @click="selected = entry"
            class="w-full text-left bg-white rounded-2xl p-4 border-2 transition shadow-sm hover:shadow-md"
            :class="selected?._id === entry._id ? 'border-purple-500 bg-purple-50' : 'border-purple-100 hover:border-purple-300'"
          >
            <p class="font-black text-purple-900 text-sm">{{ entry.studentName }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ formatDate(entry.createdAt) }}</p>
            <div class="mt-2 flex gap-1 flex-wrap">
              <span class="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-bold">
                {{ entry.report?.etapa_lowenfeld || 'Sin etapa' }}
              </span>
              <span v-if="entry.conversation?.length" class="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">
                💬 {{ entry.conversation.length }} mensajes
              </span>
            </div>
          </button>
        </div>
      </div>

      <!-- Panel derecho: detalle -->
      <div class="flex-1">
        <div v-if="!selected" class="flex flex-col items-center justify-center h-full py-20 text-center bg-white rounded-3xl border border-dashed border-purple-200">
          <p class="text-5xl mb-4">✏️</p>
          <h2 class="font-black text-purple-800 text-lg">Selecciona un análisis</h2>
          <p class="text-gray-500 text-sm mt-1">Elige un registro de la lista para ver los detalles</p>
        </div>
        <div v-else class="bg-white rounded-3xl shadow-sm border border-purple-100 overflow-hidden">
          <!-- Encabezado detalle -->
          <div class="px-6 py-5" style="background:linear-gradient(135deg,#1e1b4b,#4c1d95)">
            <h2 class="text-xl font-black text-white">{{ selected.studentName }}</h2>
            <p class="text-purple-300 text-sm">{{ formatDate(selected.createdAt) }} · {{ selected.report?.etapa_lowenfeld }}</p>
          </div>

          <div class="p-6 space-y-5">
            <!-- Reporte Pedagógico Completo -->
            <div class="border-b border-purple-50 pb-6 mb-6">
              <ReportsPedagogicalReport
                v-if="selected.report"
                :report="selected.report"
                :metrics="selected.metrics || { presion: 50, espacio: 50, cromatica: 50, fluidez: 50, cierre: 50 }"
                :studentName="selected.studentName"
              />
            </div>

            <!-- Conversación -->
            <div v-if="selected.conversation?.length">
              <h3 class="font-black text-gray-800 mb-3">💬 Conversación registrada</h3>
              <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
                <div v-for="(msg, i) in selected.conversation" :key="i"
                  class="flex gap-2"
                  :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
                >
                  <div class="max-w-[80%] rounded-2xl px-4 py-2 text-sm whitespace-pre-line"
                    :class="msg.role === 'user'
                      ? 'bg-purple-600 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'"
                  >{{ msg.text }}</div>
                </div>
              </div>
            </div>
            <div v-else class="text-sm text-gray-400 italic">Sin conversación posterior a este análisis.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
