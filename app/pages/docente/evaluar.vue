<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const studentsStore = useStudentsStore()

const messages = ref<{ id: number; role: 'assistant' | 'user'; text: string; image?: string; report?: any }[]>([])
const selectedStudentId = ref('')
const selectedImage = ref<string | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const isAnalyzing = ref(false)
const report = ref<any>(null)
const expression = ref('atento')
const showAbout = ref(false)
const historyId = ref<string | null>(null) // ID del registro en MongoDB

onMounted(async () => {
  await studentsStore.fetchAll(auth.token)
  // Mensaje inicial de Lápiz
  messages.value.push({
    id: Date.now(),
    role: 'assistant',
    text: `¡Hola, ${auth.user?.name || 'Profe'}! Soy Lápiz, tu asistente pedagógico. ✏️🤖 ¿De qué estudiante vamos a valorar el trazo hoy? Selecciona uno de la lista y sube una foto de su dibujo.`
  })
})

watch(selectedStudentId, async (newId) => {
  if (!newId) {
    historyId.value = null
    report.value = null
    messages.value = [
      {
        id: Date.now(),
        role: 'assistant',
        text: `¡Hola, ${auth.user?.name || 'Profe'}! Soy Lápiz, tu asistente pedagógico. ✏️🤖 ¿De qué estudiante vamos a valorar el trazo hoy? Selecciona uno de la lista y sube una foto de su dibujo.`
      }
    ]
    return
  }

  const student = studentsStore.students.find(s => s._id === newId)
  const studentName = student ? student.name : 'el estudiante'

  try {
    const res = await $fetch<{ history: any[] }>('/api/history', {
      headers: { authorization: `Bearer ${auth.token}` }
    })
    
    const studentHistory = res.history.filter((h: any) => h.studentId === newId)
    if (studentHistory.length > 0) {
      const latest = studentHistory[0]
      historyId.value = latest._id
      report.value = latest.report
      
      messages.value = [
        {
          id: Date.now() - 2000,
          role: 'assistant',
          text: `He cargado el historial de ${studentName}. 📋 Puedes ver su última valoración y seguir conversando conmigo.`
        },
        {
          id: Date.now() - 1000,
          role: 'assistant',
          text: `Último análisis de ${studentName} (${new Date(latest.createdAt).toLocaleDateString('es-CO')}):`,
          report: latest.report
        }
      ]
      
      if (latest.conversation && latest.conversation.length > 0) {
        latest.conversation.forEach((msg: any, index: number) => {
          messages.value.push({
            id: Date.now() + index,
            role: msg.role,
            text: msg.text
          })
        })
      }
    } else {
      historyId.value = null
      report.value = null
      messages.value = [
        {
          id: Date.now(),
          role: 'assistant',
          text: `¡Hola! Aún no he realizado ninguna valoración para ${studentName}. Por favor, sube una foto de su dibujo para comenzar. ✏️`
        }
      ]
    }
  } catch (e) {
    console.error('[History] Error al cargar historial:', e)
    historyId.value = null
    report.value = null
  }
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

  const base64Image = selectedImage.value

  // Agregar mensaje del usuario con la imagen
  messages.value.push({
    id: Date.now(),
    role: 'user',
    text: `Por favor, evalúa este dibujo de ${student.name}.`,
    image: base64Image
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
        canvasBase64: base64Image,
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

    // Guardar en historial y capturar el ID devuelto
    $fetch<{ id: string; success: boolean }>('/api/history', {
      method: 'POST',
      headers: { authorization: `Bearer ${auth.token}` },
      body: {
        studentId: student._id,
        studentName: student.name,
        report: response,
        metrics: (() => {
          const m = { presion: 50, espacio: 50, cromatica: 50, fluidez: 50, cierre: 50 }
          if (response && Array.isArray(response.indicadores)) {
            response.indicadores.forEach((ind: any) => {
              const name = ind.nombre?.toLowerCase() || ''
              const val = typeof ind.valor === 'number' ? ind.valor : parseInt(ind.valor) || 50
              if (name.includes('presi')) m.presion = val
              if (name.includes('espaci') || name.includes('ocupac')) m.espacio = val
              if (name.includes('cromat') || name.includes('color')) m.cromatica = val
              if (name.includes('fluid') || name.includes('contin')) m.fluidez = val
              if (name.includes('cierr') || name.includes('figur')) m.cierre = val
            })
          }
          return m
        })(),
        conversation: []
      }
    }).then(res => {
      historyId.value = res.id
    }).catch(e => console.warn('[History] No se pudo guardar:', e))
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

    // Actualizar la conversación en el historial si hay un registro activo
    if (historyId.value) {
      $fetch(`/api/history/${historyId.value}`, {
        method: 'PATCH',
        headers: { authorization: `Bearer ${auth.token}` },
        body: {
          messages: [
            { role: 'user', text, timestamp: new Date() },
            { role: 'assistant', text: response.text, timestamp: new Date() }
          ]
        }
      }).catch(e => console.warn('[History] No se pudo actualizar conversación:', e))
    }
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
      <NuxtLink
        to="/docente/historial"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 border-blue-200 text-blue-600 hover:bg-blue-50 transition"
      >
        📋 Ver Historial
      </NuxtLink>
    </div>

    <div class="flex-1 container mx-auto px-4 py-6 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <div class="hidden md:flex flex-col items-center justify-start sticky top-24 h-max">
        <div class="bg-white rounded-3xl p-6 shadow-sm w-full flex flex-col items-center border border-purple-100 relative">
          <AgentLapizAvatar :size="180" :expression="expression" />
          <h2 class="font-black text-purple-900 mt-4 text-lg">Lápiz</h2>
          <p class="text-xs text-gray-500 font-medium uppercase tracking-wide">Asistente Pedagógico</p>
          <button
            @click="showAbout = true"
            class="mt-4 w-full text-xs font-bold text-purple-600 border border-purple-200 rounded-xl py-2 px-3 hover:bg-purple-50 transition flex items-center justify-center gap-1"
          >
            <span>ℹ️</span> Acerca de Lápiz
          </button>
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

  <!-- Modal: Acerca de Lápiz -->
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="showAbout" class="fixed inset-0 z-50 flex items-center justify-center p-4" style="background:rgba(0,0,0,0.5)" @click.self="showAbout = false">
        <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
          <!-- Header modal -->
          <div class="flex items-center gap-4 px-8 py-5" style="background:linear-gradient(135deg,#1e1b4b,#4c1d95)">
            <AgentLapizAvatar :size="64" expression="explicando" />
            <div>
              <h2 class="text-xl font-black text-white">✨ Acerca de Lápiz</h2>
              <p class="text-purple-300 text-sm">Asistente Pedagógico Inteligente · Trazo &amp; Dato</p>
            </div>
            <button @click="showAbout = false" class="ml-auto text-purple-300 hover:text-white transition text-2xl font-bold">&times;</button>
          </div>
          <!-- Cuerpo -->
          <div class="px-8 py-6 space-y-4 overflow-y-auto max-h-[70vh] text-sm text-gray-700 leading-relaxed">
            <p>
              <strong class="text-purple-800">Lápiz</strong> es un asistente pedagógico inteligente y agente co-evaluador formativo, desarrollado en el marco del proyecto <em>Trazo &amp; Dato</em>. Su propósito fundamental es automatizar y optimizar la evaluación del desarrollo grafomotor en niños de la primera infancia (de 3 a 6 años), aliviando la carga administrativa y de diagnóstico manual que enfrentan los docentes en primera infancia.
            </p>
            <div class="bg-purple-50 rounded-2xl p-4 border border-purple-100">
              <h3 class="font-black text-purple-800 mb-1">📊 Soporte Técnico y Analítico</h3>
              <p>Actúa como un consultor psicopedagógico digital para el maestro, procesando en tiempo real imágenes de trazos y dibujos mediante Inteligencia Artificial Generativa.</p>
            </div>
            <div class="bg-blue-50 rounded-2xl p-4 border border-blue-100">
              <h3 class="font-black text-blue-800 mb-1">🧠 Andamiaje en la Zona de Desarrollo Próximo (ZDP)</h3>
              <p>Basado en los principios constructivistas de Vygotsky, su propósito interactivo no es dar respuestas automáticas ni resolver los ejercicios por el niño, sino ofrecer pistas de razonamiento socrático y sugerencias dinámicas que fomenten la autorregulación motriz y el aprendizaje autónomo.</p>
            </div>
            <div class="bg-green-50 rounded-2xl p-4 border border-green-100">
              <h3 class="font-black text-green-800 mb-1">⏱️ Optimización del Tiempo Docente</h3>
              <p>Al asumir el análisis técnico estructurado y la generación instantánea de informes, Lápiz busca liberar hasta un <strong>80% del tiempo del educador</strong>. Esto le permite al maestro concentrarse en lo insustituible: la mediación emocional, la empatía y la personalización de la enseñanza en el aula.</p>
            </div>
            <div class="bg-amber-50 rounded-2xl p-4 border border-amber-100">
              <h3 class="font-black text-amber-800 mb-1">🛡️ Rol Asistencial No Clínico</h3>
              <p>El agente está estrictamente delimitado para actuar bajo el esquema <strong>Human-in-the-Loop</strong> (humano en el bucle). Su propósito es potenciar el «ojo pedagógico» del docente proporcionando métricas y sugerencias curriculares ancladas a guías oficiales (mediante arquitectura RAG), sin emitir diagnósticos médicos o clínicos.</p>
            </div>
          </div>
          <div class="px-8 py-4 border-t border-gray-100 text-right">
            <button @click="showAbout = false" class="px-6 py-2 rounded-xl font-bold bg-purple-600 text-white hover:bg-purple-700 transition">Entendido 👍</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
