<script setup lang="ts">
const props = defineProps<{ student: any }>()
const { getLevelInfo } = useMetrics()

const avg = computed(() => {
  if (!props.student.avgMetrics) return null
  const vals = Object.values(props.student.avgMetrics as Record<string, number>)
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
})
const level = computed(() => avg.value !== null ? getLevelInfo(avg.value) : null)
</script>

<template>
  <tr class="border-b border-gray-100 hover:bg-purple-50 transition-colors">
    <td class="py-3 px-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">{{ student.avatarEmoji }}</span>
        <div>
          <p class="font-bold text-sm text-gray-800">{{ student.name }}</p>
          <p class="text-xs text-gray-400">{{ student.age }} años</p>
        </div>
      </div>
    </td>
    <td class="py-3 px-4 text-sm text-gray-600 capitalize">{{ student.grade }}</td>
    <td class="py-3 px-4 text-sm text-gray-600">Grupo {{ student.group }}</td>
    <td class="py-3 px-4">
      <span v-if="level" class="px-2 py-1 rounded-full text-xs font-bold text-white"
        :style="{ background: level.color }">{{ level.label }}</span>
      <span v-else class="text-gray-400 text-xs">Sin sesiones</span>
    </td>
    <td class="py-3 px-4 text-sm text-gray-500">{{ student.totalSessions }}</td>
    <td class="py-3 px-4">
      <NuxtLink :to="`/docente/estudiantes/${student._id}`"
        class="text-xs font-bold hover:underline" style="color:#7c3aed">
        Ver perfil →
      </NuxtLink>
    </td>
  </tr>
</template>
