<!-- app/components/gamification/MissionCard.vue -->
<script setup lang="ts">
const props = defineProps<{
  mission: { id: number; title: string; description: string; badge: string; completed: boolean }
}>()
const emit = defineEmits<{ start: [id: number] }>()
</script>

<template>
  <div @click="emit('start', mission.id)"
    :class="['rounded-2xl p-5 cursor-pointer transition-all border-2',
      mission.completed ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200 hover:border-primary hover:shadow-lg']">
    <div class="flex justify-between items-start mb-3">
      <span class="text-4xl">{{ mission.badge }}</span>
      <span v-if="mission.completed" class="text-yellow-500 text-2xl">⭐</span>
      <span v-else class="text-gray-300 text-2xl">⭐</span>
    </div>
    <h3 class="font-black text-gray-800 mb-1">{{ mission.title }}</h3>
    <p class="text-sm text-gray-500">{{ mission.description }}</p>
    <div v-if="mission.completed" class="mt-2 text-xs text-green-600 font-bold">¡Completada! ✓</div>
  </div>
</template>
