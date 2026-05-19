<script setup lang="ts">
import { ref, onMounted } from 'vue'

definePageMeta({ middleware: 'auth' })

const isUploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const selectedFiles = ref<File[]>([])
const uploadResult = ref<{ success: boolean; message: string; filesProcessed?: string[] } | null>(null)

// Historial de archivos subidos
const ingestedFiles = ref<{filename: string, chunkCount: number, lastUpdated: string}[]>([])
const isLoadingFiles = ref(true)

async function fetchIngestedFiles() {
  isLoadingFiles.value = true
  try {
    const response = await $fetch('/api/knowledge/files')
    if (response.success) {
      ingestedFiles.value = response.files
    }
  } catch (error) {
    console.error('Error cargando archivos ingeridos:', error)
  } finally {
    isLoadingFiles.value = false
  }
}

onMounted(() => {
  fetchIngestedFiles()
})

function triggerFileInput() {
  fileInput.value?.click()
}

function handleFileChange(event: Event) {
  const files = (event.target as HTMLInputElement).files
  if (!files) return
  
  selectedFiles.value = Array.from(files).filter(f => f.name.endsWith('.md'))
}

async function uploadFiles() {
  if (selectedFiles.value.length === 0) return
  
  isUploading.value = true
  uploadResult.value = null
  
  const formData = new FormData()
  for (const file of selectedFiles.value) {
    formData.append('file', file)
  }

  try {
    const response = await $fetch('/api/knowledge/ingest', {
      method: 'POST',
      body: formData
    })
    
    uploadResult.value = response
    selectedFiles.value = [] // Limpiar
    // Actualizar la lista después de subir
    fetchIngestedFiles()
  } catch (error: any) {
    console.error(error)
    uploadResult.value = {
      success: false,
      message: error.data?.message || 'Error al procesar los archivos. Asegúrate de tener permisos en la API y conexión a MongoDB.'
    }
  } finally {
    isUploading.value = false
    if (fileInput.value) fileInput.value.value = ''
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col" style="background:#f8f5ff">
    <!-- Header -->
    <div class="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
      <div class="flex items-center gap-3">
        <NuxtLink to="/docente" class="text-gray-400 hover:text-purple-600 transition font-bold">← Volver al Dashboard</NuxtLink>
        <h1 class="text-xl font-black ml-4" style="color:#7c3aed">🧠 Base de Conocimiento (RAG)</h1>
      </div>
    </div>

    <div class="flex-1 container mx-auto px-4 py-8 max-w-4xl">
      <div class="bg-white rounded-3xl p-8 shadow-sm border border-purple-100 mb-6">
        <h2 class="text-2xl font-black text-purple-900 mb-4">Alimenta a Lápiz con nuevos documentos</h2>
        <p class="text-gray-600 mb-6">
          Sube documentos pedagógicos, artículos o guías en formato <strong>Markdown (.md)</strong>. Lápiz los procesará (generando representaciones vectoriales) y los utilizará para mejorar sus respuestas en la Valoración Asistida.
        </p>

        <!-- Drag and Drop / Upload Area -->
        <div 
          class="border-2 border-dashed border-purple-300 rounded-2xl p-10 text-center hover:bg-purple-50 transition cursor-pointer flex flex-col items-center justify-center gap-4"
          @click="triggerFileInput"
        >
          <div class="text-5xl">📄</div>
          <div>
            <h3 class="font-bold text-lg text-purple-800">Haz clic para seleccionar archivos</h3>
            <p class="text-sm text-gray-500">Solo se aceptan archivos terminados en .md</p>
          </div>
          <input type="file" ref="fileInput" multiple accept=".md" class="hidden" @change="handleFileChange" />
        </div>

        <!-- Archivos Seleccionados -->
        <div v-if="selectedFiles.length > 0" class="mt-6 bg-purple-50 rounded-xl p-4 border border-purple-100">
          <h4 class="font-bold text-purple-900 text-sm mb-3">Archivos listos para ingerir:</h4>
          <ul class="flex flex-col gap-2">
            <li v-for="file in selectedFiles" :key="file.name" class="flex items-center gap-2 text-sm bg-white p-2 rounded-lg shadow-sm">
              <span class="text-purple-500">✅</span> {{ file.name }}
            </li>
          </ul>
          
          <div class="mt-4 flex justify-end">
            <button 
              @click="uploadFiles" 
              :disabled="isUploading"
              class="px-6 py-3 rounded-xl font-bold bg-purple-600 text-white hover:bg-purple-700 transition disabled:opacity-50 flex items-center gap-2"
            >
              <span v-if="isUploading">⏳ Procesando y Vectorizando...</span>
              <span v-else>🧠 Enseñar a Lápiz</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Resultados de la Subida -->
      <div v-if="uploadResult" class="p-6 rounded-2xl border mb-6" :class="uploadResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'">
        <div class="flex items-center gap-3 mb-2">
          <span class="text-2xl">{{ uploadResult.success ? '✅' : '❌' }}</span>
          <h3 class="font-bold text-lg" :class="uploadResult.success ? 'text-green-800' : 'text-red-800'">
            {{ uploadResult.success ? '¡Conocimiento Asimilado!' : 'Error en la Ingesta' }}
          </h3>
        </div>
        <p :class="uploadResult.success ? 'text-green-700' : 'text-red-700'">{{ uploadResult.message }}</p>
      </div>

      <!-- Historial de Archivos -->
      <div class="bg-white rounded-3xl p-8 shadow-sm border border-purple-100">
        <h2 class="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
          <span>📚</span> Archivos en la Base de Conocimiento
        </h2>
        
        <div v-if="isLoadingFiles" class="text-center py-6 text-gray-500">
          Cargando registro de archivos...
        </div>
        <div v-else-if="ingestedFiles.length === 0" class="text-center py-8 bg-gray-50 rounded-xl border border-gray-100">
          <span class="text-3xl mb-2 block">📭</span>
          <p class="text-gray-500">Aún no hay archivos en la base de conocimiento.</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-purple-50 text-purple-900 text-sm">
                <th class="py-3 px-4 rounded-tl-xl font-bold">Nombre del Documento</th>
                <th class="py-3 px-4 font-bold">Fragmentos Extraídos</th>
                <th class="py-3 px-4 rounded-tr-xl font-bold text-right">Última Actualización</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="file in ingestedFiles" :key="file.filename" class="border-b border-gray-100 hover:bg-gray-50 transition">
                <td class="py-3 px-4 font-medium text-gray-800">{{ file.filename }}</td>
                <td class="py-3 px-4 text-gray-600">
                  <span class="bg-purple-100 text-purple-700 px-2 py-1 rounded-md text-xs font-bold">{{ file.chunkCount }} párrafos</span>
                </td>
                <td class="py-3 px-4 text-right text-sm text-gray-500">
                  {{ new Date(file.lastUpdated).toLocaleDateString() }} {{ new Date(file.lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </div>
</template>
