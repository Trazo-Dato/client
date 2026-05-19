<script setup lang="ts">
import AgentPedagogicalReport from './PedagogicalReport.vue'

defineProps<{
  messages: { id: number; role: 'assistant' | 'user'; text: string; image?: string; report?: any }[]
}>()
</script>

<template>
  <div class="flex flex-col gap-6">
    <div
      v-for="msg in messages"
      :key="msg.id"
      class="flex gap-3"
      :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
    >
      <!-- Avatar Lápiz miniatura para assistant -->
      <div v-if="msg.role === 'assistant'" class="w-10 h-10 flex-shrink-0 bg-white rounded-full border-2 border-purple-200 overflow-hidden flex items-center justify-center mt-1">
        <AgentLapizAvatar size="40" expression="atento" />
      </div>

      <!-- Contenedor del mensaje y reporte -->
      <div class="flex flex-col gap-3" :class="msg.role === 'user' ? 'items-end max-w-[80%]' : 'items-start w-full'">
        <!-- Burbuja de mensaje -->
        <div
          class="px-4 py-3 rounded-2xl"
          :class="msg.role === 'user' 
            ? 'bg-purple-600 text-white rounded-tr-sm' 
            : 'bg-white border border-gray-100 text-gray-700 rounded-tl-sm shadow-sm max-w-[90%]'"
        >
          <p class="text-sm font-medium whitespace-pre-line">{{ msg.text }}</p>
          <img v-if="msg.image" :src="msg.image" class="mt-2 rounded-lg max-h-48 object-contain border border-purple-200" />
        </div>

        <!-- Reporte Pedagógico Integrado -->
        <div v-if="msg.report" class="w-full">
          <AgentPedagogicalReport :report="msg.report" />
        </div>
      </div>

      <!-- Avatar usuario miniatura -->
      <div v-if="msg.role === 'user'" class="w-10 h-10 flex-shrink-0 bg-purple-100 text-purple-600 font-bold rounded-full border-2 border-purple-200 flex items-center justify-center text-sm mt-1">
        Yo
      </div>
    </div>
  </div>
</template>
