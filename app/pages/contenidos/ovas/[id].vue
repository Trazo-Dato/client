<!-- app/pages/contenidos/ovas/[id].vue -->
<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const auth = useAuthStore()
const studentsStore = useStudentsStore()
const ovaId = Number(route.params.id)

if (![1, 2, 3].includes(ovaId)) {
  await navigateTo('/contenidos/ovas')
}

const ovaInfo: Record<number, { title: string; emoji: string; color: string }> = {
  1: { title: 'El Dibujo como Tecnología', emoji: '🎨', color: '#7c3aed' },
  2: { title: 'Laboratorio del Dibujo Infantil', emoji: '🧪', color: '#db2877' },
  3: { title: 'OVA Grafomotricidad Completa', emoji: '🖊️', color: '#1b6ca8' },
}

const ova = ovaInfo[ovaId]!
const iframeUrl = `/ovas/ova_${ovaId}/index.html`

const completed = ref(false)
const markLoading = ref(false)
const marked = ref(false)

const selectedStudentId = ref('')
const showStudentPicker = ref(false)
const savingSession = ref(false)
const savedEvents = ref<string[]>([])

onMounted(async () => {
  await studentsStore.fetchAll(auth.token)

  try {
    await $fetch('/api/ovas/track', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { ovaId, action: 'started' }
    })
  } catch { /* silencioso */ }

  window.addEventListener('message', onOvaMessage)
})

onUnmounted(() => {
  window.removeEventListener('message', onOvaMessage)
})

async function onOvaMessage(e: MessageEvent) {
  // Formato nuevo: { type:'ova_event', ovaId, action, ... }
  if (e.data?.type === 'ova_event' && e.data?.ovaId === ovaId) {
    const { action, score, points, quizLevel, metrics, studentName } = e.data

    if (action === 'completed') {
      markCompleted(score)
    }

    if (selectedStudentId.value) {
      await saveStudentEvent({ action, score, points, quizLevel, metrics, studentName })
    }
  }

  // Formato legacy: { ova, completed }
  if (e.data?.ova === ovaId && e.data?.completed) {
    markCompleted(e.data.score)
  }
}

async function saveStudentEvent(data: any) {
  if (savingSession.value) return
  savingSession.value = true
  try {
    await $fetch('/api/ovas/session', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId: selectedStudentId.value,
        ovaId,
        ...data,
      }
    })
    const label = data.action === 'completed' ? 'Completado' : `Quiz ${data.quizLevel ?? ''}`
    savedEvents.value.push(label)
    setTimeout(() => { savedEvents.value.shift() }, 4000)
  } catch { /* silencioso */ } finally {
    savingSession.value = false
  }
}

async function markCompleted(score?: number) {
  if (marked.value || markLoading.value) return
  markLoading.value = true
  try {
    await $fetch('/api/ovas/track', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { ovaId, action: 'completed', score }
    })
    completed.value = true
    marked.value = true
  } catch { /* silencioso */ } finally {
    markLoading.value = false
  }
}

const selectedStudent = computed(() =>
  studentsStore.students.find((s: any) => s._id === selectedStudentId.value)
)
</script>

<template>
  <div class="flex flex-col" style="height:100vh;background:#0f172a">
    <!-- Barra superior del visor -->
    <div class="flex items-center gap-3 px-4 py-2.5 flex-shrink-0"
      :style="`background:linear-gradient(135deg,${ova.color},${ova.color}cc)`">
      <NuxtLink to="/contenidos/ovas"
        class="text-white/80 hover:text-white text-sm font-bold transition-colors flex items-center gap-1">
        ← OVAs
      </NuxtLink>
      <div class="w-px h-5 bg-white/30" />
      <span class="text-xl">{{ ova.emoji }}</span>
      <span class="text-white font-black text-sm">{{ ova.title }}</span>

      <div class="ml-auto flex items-center gap-2">
        <!-- Selector de estudiante -->
        <div class="relative">
          <button @click="showStudentPicker = !showStudentPicker"
            class="text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all"
            style="background:rgba(255,255,255,0.15);color:white;border:1px solid rgba(255,255,255,0.3)">
            👤 {{ selectedStudent ? selectedStudent.name : 'Seleccionar estudiante' }}
            <span class="text-white/60">▾</span>
          </button>
          <div v-if="showStudentPicker"
            class="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-2xl overflow-hidden z-50 min-w-48">
            <button @click="selectedStudentId = ''; showStudentPicker = false"
              class="w-full text-left px-3 py-2 text-xs text-gray-400 hover:bg-gray-50 border-b border-gray-100">
              Sin estudiante vinculado
            </button>
            <button v-for="st in studentsStore.students" :key="st._id"
              @click="selectedStudentId = st._id; showStudentPicker = false"
              class="w-full text-left px-3 py-2 text-xs hover:bg-purple-50 flex items-center gap-2"
              :class="selectedStudentId === st._id ? 'bg-purple-50 font-black' : 'text-gray-700'">
              <span>{{ st.avatarEmoji }}</span>
              <span>{{ st.name }}</span>
              <span class="text-gray-400 ml-auto">{{ st.grade }}</span>
            </button>
            <div v-if="!studentsStore.students.length"
              class="px-3 py-2 text-xs text-gray-400">No hay estudiantes</div>
          </div>
        </div>

        <!-- Indicador de guardado -->
        <Transition name="fade">
          <span v-if="savedEvents.length"
            class="text-xs font-bold bg-green-400/20 border border-green-300/30 text-green-300 px-2 py-1 rounded-full">
            ✅ {{ savedEvents[0] }} guardado
          </span>
        </Transition>

        <!-- Botón completado -->
        <div v-if="completed || marked"
          class="flex items-center gap-1.5 bg-green-400/20 border border-green-300/30 rounded-full px-3 py-1">
          <span class="text-green-300 text-xs font-black">✅ Completado</span>
        </div>
        <button v-else
          @click="markCompleted()"
          :disabled="markLoading"
          class="text-xs font-black px-4 py-1.5 rounded-full transition-all disabled:opacity-60"
          style="background:rgba(255,255,255,0.2);color:white;border:1px solid rgba(255,255,255,0.3)"
          :class="{ 'hover:bg-white/30': !markLoading }">
          {{ markLoading ? 'Guardando...' : '✓ Marcar como completado' }}
        </button>

        <!-- Abrir en nueva pestaña -->
        <a :href="iframeUrl" target="_blank"
          class="text-xs font-bold text-white/70 hover:text-white px-2 py-1 rounded transition-colors"
          title="Abrir en pantalla completa">
          ⛶
        </a>
      </div>
    </div>

    <!-- Aviso si no hay estudiante seleccionado -->
    <div v-if="!selectedStudentId"
      class="flex-shrink-0 px-4 py-1.5 text-center text-xs font-bold"
      style="background:rgba(251,191,36,0.15);color:#fbbf24;border-bottom:1px solid rgba(251,191,36,0.2)">
      ℹ️ Selecciona un estudiante para registrar su progreso en el OVA
    </div>

    <!-- iframe del OVA -->
    <iframe
      :src="iframeUrl"
      class="flex-1 w-full border-0"
      :title="ova.title"
      allow="fullscreen"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
    />

    <!-- Banner de completado -->
    <Transition name="slide-up">
      <div v-if="completed"
        class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-50">
        <span class="text-xl">🎉</span>
        <div>
          <p class="font-black text-sm">¡OVA completado!</p>
          <p class="text-green-100 text-xs">Tu progreso quedó registrado en la plataforma.</p>
        </div>
        <NuxtLink to="/contenidos/ovas"
          class="ml-2 bg-white text-green-700 font-black text-xs px-3 py-1.5 rounded-xl hover:bg-green-50 transition">
          Ver OVAs →
        </NuxtLink>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-up-enter-active { transition: all 0.4s cubic-bezier(.05,.74,.26,.99); }
.slide-up-leave-active { transition: all 0.3s ease; }
.slide-up-enter-from { opacity: 0; transform: translate(-50%, 20px); }
.slide-up-leave-to { opacity: 0; transform: translate(-50%, 20px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
