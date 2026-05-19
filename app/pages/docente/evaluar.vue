<script setup lang="ts">
import { ref, onMounted } from 'vue'

definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const studentsStore = useStudentsStore()

const messages = ref<{ id: number; role: 'assistant' | 'user'; text: string; image?: string }[]>([])
const selectedStudentId = ref('')
const selectedImage = ref<string | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const isAnalyzing = ref(false)
const report = ref<any>(null)
const expression = ref('atento')

onMounted(async () => {
  await studentsStore.fetchAll(auth.token)
  // Mensaje inicial de Lápiz
  messages.value.push({
    id: Date.now(),
    role: 'assistant',
    text: `¡Hola, ${auth.user?.name || 'Profe'}! Soy Lápiz, tu asistente pedagógico. ✏️🤖 ¿De qué estudiante vamos a valorar el trazo hoy? Selecciona uno de la lista y sube una foto de su dibujo.`
  })
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    selectedImage.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

async function analyzeDrawing() {
  if (!selectedStudentId.value || !selectedImage.value) return

  const student = studentsStore.students.find(s => s._id === selectedStudentId.value)
  if (!student) return

  // Agregar mensaje del usuario con la imagen
  messages.value.push({
    id: Date.now(),
    role: 'user',
    text: `Por favor, evalúa este dibujo de ${student.name}.`,
    image: selectedImage.value
  })

  // Estado de carga
  isAnalyzing.value = true
  expression.value = 'explicando'
  report.value = null
  selectedImage.value = null

  try {
    const response = await $fetch('/api/ai/analyze', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId: student._id,
        prompt: 'imagen_cargada',
        canvasBase64: messages.value[messages.value.length - 1].image,
        metrics: { presion: 50, espacio: 50, cromatica: 50, fluidez: 50, cierre: 50 } // Default metrics since it's an image
      }
    })

    report.value = response
    expression.value = 'importante'
    
    // Mensaje final de Lápiz
    messages.value.push({
      id: Date.now(),
      role: 'assistant',
      text: `He analizado el trazo de ${student.name}. Aquí tienes la valoración pedagógica. ¡Espero que estas sugerencias te sean útiles! 👇`,
      report: response
    })
  } catch (error) {
    console.error(error)
    messages.value.push({
      id: Date.now(),
      role: 'assistant',
      text: 'Ups... Tuve un problema analizando el dibujo. Por favor, intenta nuevamente.'
    })
    expression.value = 'atento'
  } finally {
    isAnalyzing.value = false
    setTimeout(() => { if (expression.value !== 'importante') expression.value = 'atento' }, 3000)
  }
}

const chatInput = ref('')
const isChatting = ref(false)

async function sendChatMessage() {
  if (!chatInput.value.trim() || isAnalyzing.value || isChatting.value) return
  
  const text = chatInput.value.trim()
  chatInput.value = ''
  
  messages.value.push({ id: Date.now(), role: 'user', text })
  isChatting.value = true
  expression.value = 'atento'
  
  const payloadMessages = messages.value.map(m => ({ role: m.role, text: m.text }))
  
  // Si hay un reporte previo, insertarlo silenciosamente en el historial que se envía a la API
  if (report.value) {
    payloadMessages.splice(payloadMessages.length - 1, 0, {
      role: 'user',
      text: `[Contexto interno: El reporte pedagógico generado previamente es: ${JSON.stringify(report.value)}]`
    })
  }

  try {
    const response = await $fetch<{ text: string }>('/api/ai/chat', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: { messages: payloadMessages }
    })
    
    expression.value = 'explicando'
    messages.value.push({ id: Date.now(), role: 'assistant', text: response.text })
  } catch (error) {
    console.error(error)
    messages.value.push({ id: Date.now(), role: 'assistant', text: 'Ups... Tuve un problema procesando tu mensaje. Intenta nuevamente.' })
  } finally {
    isChatting.value = false
    setTimeout(() => { expression.value = 'atento' }, 3000)
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col" style="background:#f8f5ff">
    <!-- Header -->
    <div class="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
      <div class="flex items-center gap-3">
        <NuxtLink to="/docente" class="text-gray-400 hover:text-purple-600 transition font-bold">← Volver al Dashboard</NuxtLink>
        <h1 class="text-xl font-black ml-4" style="color:#7c3aed">Valoración Asistida</h1>
      </div>
    </div>

    <div class="flex-1 container mx-auto px-4 py-6 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <!-- Panel Izquierdo: Avatar Lápiz -->
      <div class="hidden md:flex flex-col items-center justify-start sticky top-24 h-max">
        <div class="bg-white rounded-3xl p-6 shadow-sm w-full flex flex-col items-center border border-purple-100 relative">
          <AgentLapizAvatar :size="180" :expression="expression" />
          <h2 class="font-black text-purple-900 mt-4 text-lg">Lápiz API</h2>
          <p class="text-xs text-gray-500 font-medium uppercase tracking-wide">Asistente Pedagógico</p>
        </div>
      </div>

      <!-- Área Central: Chat y Controles -->
      <div class="md:col-span-2 flex flex-col gap-4">
        
        <!-- Chat Historial -->
        <div class="bg-transparent rounded-xl flex-1 overflow-y-auto pb-4">
          <AgentLapizChat :messages="messages" />
          
          <!-- Cargando indicator -->
          <div v-if="isAnalyzing" class="flex gap-3 mt-4 justify-start">
             <div class="w-10 h-10 flex-shrink-0 bg-white rounded-full border-2 border-purple-200 overflow-hidden flex items-center justify-center mt-1">
              <AgentLapizAvatar size="40" expression="explicando" />
            </div>
            <div class="bg-white border border-gray-100 text-gray-500 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex gap-1 items-center max-w-[90%]">
              <span class="animate-bounce">●</span><span class="animate-bounce delay-75">●</span><span class="animate-bounce delay-150">●</span>
              <span class="ml-2 text-sm font-bold">Analizando trazos...</span>
            </div>
          </div>
        </div>

        <!-- Panel de Input (Bottom) -->
        <div class="bg-white p-4 rounded-2xl shadow-lg border border-purple-100 flex flex-col gap-3 sticky bottom-4">
          <div class="flex flex-col sm:flex-row gap-3 items-center">
            
            <select v-model="selectedStudentId" class="flex-1 bg-purple-50 border border-purple-100 text-purple-900 text-sm rounded-xl px-4 py-3 font-bold focus:ring focus:ring-purple-200 outline-none w-full">
              <option value="" disabled>1. Selecciona un estudiante...</option>
              <option v-for="s in studentsStore.students" :key="s._id" :value="s._id">
                {{ s.avatarEmoji }} {{ s.name }} ({{ s.age }} años)
              </option>
            </select>

            <button 
              @click="triggerFileInput" 
              class="w-full sm:w-auto px-4 py-3 rounded-xl font-bold bg-white border-2 border-purple-200 text-purple-600 hover:bg-purple-50 transition flex items-center justify-center gap-2"
            >
              <span>📷</span> 2. Cargar dibujo
            </button>
            <input type="file" ref="fileInput" accept="image/*" class="hidden" @change="handleFileChange" />

          </div>

          <!-- Vista previa de imagen seleccionada -->
          <div v-if="selectedImage" class="flex items-center justify-between bg-purple-50 p-2 rounded-lg border border-purple-100 mb-2">
            <div class="flex items-center gap-3">
              <img :src="selectedImage" class="w-12 h-12 object-cover rounded-md border border-purple-200" />
              <span class="text-sm font-bold text-purple-800">Imagen lista para analizar</span>
            </div>
            <div class="flex gap-2">
              <button @click="selectedImage = null" class="text-red-500 hover:bg-red-50 p-2 rounded-lg font-bold text-sm transition">❌ Cancelar</button>
              <button @click="analyzeDrawing" :disabled="!selectedStudentId || isAnalyzing" class="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-purple-700 transition disabled:opacity-50">
                ✨ Evaluar Trazo
              </button>
            </div>
          </div>

          <!-- Input de Chat Conversacional (Solo si ya evaluó o para preguntar directamente) -->
          <div class="flex items-center gap-2 border-t border-purple-50 pt-3">
            <input 
              v-model="chatInput" 
              @keyup.enter="sendChatMessage"
              type="text" 
              placeholder="Hazle una pregunta a Lápiz sobre el trazo o sugerencias..." 
              class="flex-1 bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl px-4 py-3 focus:ring focus:ring-purple-200 outline-none"
              :disabled="isChatting || isAnalyzing"
            />
            <button 
              @click="sendChatMessage" 
              :disabled="!chatInput.trim() || isChatting || isAnalyzing"
              class="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 transition disabled:opacity-50 flex-shrink-0"
            >
              <span v-if="isChatting">⏳</span>
              <span v-else>📤</span>
            </button>
          </div>

        </div>

      </div>
    </div>

    <!-- Banner Ético -->
    <div class="bg-slate-800 text-slate-300 text-xs py-2 px-4 text-center font-medium mt-auto">
      Sistema de apoyo pedagógico mediado por IA generativa. Supervisión docente requerida.
    </div>
  </div>
</template>
