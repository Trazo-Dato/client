<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [color: string] }>()

const colors = [
  { hex: '#ef4444', label: 'Alegría' }, { hex: '#f97316', label: 'Energía' },
  { hex: '#eab308', label: 'Felicidad' }, { hex: '#22c55e', label: 'Calma' },
  { hex: '#3b82f6', label: 'Tranquilo' }, { hex: '#8b5cf6', label: 'Imaginación' },
  { hex: '#ec4899', label: 'Amor' }, { hex: '#06b6d4', label: 'Libertad' },
  { hex: '#84cc16', label: 'Naturaleza' }, { hex: '#7c3aed', label: 'Misterio' },
  { hex: '#1e293b', label: 'Oscuro' },
]
</script>

<template>
  <div class="flex flex-wrap gap-1.5">
    <button
      v-for="c in colors" :key="c.hex"
      @click="emit('update:modelValue', c.hex)"
      :title="c.label"
      :style="{
        background: c.hex,
        border: modelValue === c.hex ? '3px solid #7c3aed' : '2px solid #e5e7eb',
        transform: modelValue === c.hex ? 'scale(1.2)' : 'scale(1)'
      }"
      class="w-7 h-7 rounded-full transition-all hover:scale-110"
    />
    <input
      type="color"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      class="w-7 h-7 rounded-full border-2 border-gray-200 cursor-pointer"
      title="Color personalizado"
    />
  </div>
</template>
