<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  expression: {
    type: String,
    default: 'atento', // 'atento' | 'explicando' | 'importante'
  },
  size: {
    type: [Number, String],
    default: 150
  }
})

const eyes = computed(() => {
  if (props.expression === 'importante') {
    return `
      <!-- Ojos redondos -->
      <circle cx="95" cy="115" r="8" fill="#5CE1E6" filter="url(#glow)"/>
      <circle cx="145" cy="115" r="8" fill="#5CE1E6" filter="url(#glow)"/>
    `
  } else if (props.expression === 'explicando') {
    return `
      <!-- Ojos sonrientes ^^ -->
      <path d="M 85 120 Q 95 105 105 120" fill="none" stroke="#5CE1E6" stroke-width="6" stroke-linecap="round" filter="url(#glow)"/>
      <path d="M 135 120 Q 145 105 155 120" fill="none" stroke="#5CE1E6" stroke-width="6" stroke-linecap="round" filter="url(#glow)"/>
    `
  } else {
    // atento: un ojo normal, uno guiñando
    return `
      <!-- Ojo normal -->
      <path d="M 85 110 C 85 100, 105 100, 105 110 C 105 120, 85 120, 85 110" fill="#5CE1E6" filter="url(#glow)"/>
      <!-- Ojo guiñando -->
      <path d="M 135 110 L 145 120 L 155 110" fill="none" stroke="#5CE1E6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
    `
  }
})

const mouth = computed(() => {
  if (props.expression === 'importante') {
    return `<circle cx="120" cy="140" r="5" fill="#5CE1E6" filter="url(#glow)"/>`
  } else if (props.expression === 'explicando') {
    return `<path d="M 105 135 Q 120 155 135 135 Z" fill="#5CE1E6" filter="url(#glow)"/>`
  } else {
    return `<path d="M 105 135 Q 120 155 135 135" fill="none" stroke="#5CE1E6" stroke-width="6" stroke-linecap="round" filter="url(#glow)"/>`
  }
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg" class="lapiz-avatar">
    <defs>
      <!-- Resplandores -->
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      <!-- Gradiente cuerpo lápiz -->
      <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E59400" />
        <stop offset="30%" stop-color="#FFB81C" />
        <stop offset="70%" stop-color="#FFB81C" />
        <stop offset="100%" stop-color="#D98A00" />
      </linearGradient>
      <!-- Gradiente metal -->
      <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#999" />
        <stop offset="50%" stop-color="#E6E6E6" />
        <stop offset="100%" stop-color="#808080" />
      </linearGradient>
    </defs>

    <g transform="translate(0, 10)">
      <!-- Antena -->
      <line x1="170" y1="80" x2="190" y2="40" stroke="#333" stroke-width="4" stroke-linecap="round"/>
      <circle cx="190" cy="40" r="6" fill="#2B6CC4" />

      <!-- Borrador rojo superior -->
      <path d="M 70 40 Q 120 10 170 40 L 170 60 L 70 60 Z" fill="#FF6B6B" />
      <ellipse cx="120" cy="35" rx="50" ry="15" fill="#FF8585" />

      <!-- Casquillo de metal -->
      <rect x="68" y="55" width="104" height="25" rx="2" fill="url(#metalGrad)" />
      <!-- Remaches -->
      <circle cx="85" cy="67" r="3" fill="#666" />
      <circle cx="120" cy="67" r="3" fill="#666" />
      <circle cx="155" cy="67" r="3" fill="#666" />

      <!-- Cuerpo amarillo principal -->
      <path d="M 68 80 L 172 80 L 160 200 L 80 200 Z" fill="url(#bodyGrad)" />

      <!-- Brazos -->
      <path d="M 68 150 Q 40 160 45 180" fill="none" stroke="url(#metalGrad)" stroke-width="12" stroke-linecap="round" />
      <path d="M 172 150 Q 200 160 195 180" fill="none" stroke="url(#metalGrad)" stroke-width="12" stroke-linecap="round" />
      <!-- Manos (blancas) -->
      <circle cx="45" cy="185" r="10" fill="#FFF" stroke="#CCC" stroke-width="2" />
      <circle cx="195" cy="185" r="10" fill="#FFF" stroke="#CCC" stroke-width="2" />

      <!-- Punta de madera -->
      <polygon points="80,200 160,200 120,250" fill="#E6C280" />
      <!-- Mina negra -->
      <polygon points="104,230 136,230 120,250" fill="#333" />

      <!-- Placa "API" en el pecho -->
      <rect x="95" y="165" width="50" height="20" rx="4" fill="#2B6CC4" />
      <text x="120" y="180" fill="#FFF" font-family="Arial, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">API</text>

      <!-- Botón brillante abajo de la placa -->
      <circle cx="120" cy="195" r="5" fill="#333" />
      <circle cx="120" cy="195" r="3" fill="#5CE1E6" filter="url(#glow)" />

      <!-- Audífonos (laterales) -->
      <rect x="55" y="100" width="15" height="40" rx="7" fill="#2B6CC4" />
      <rect x="170" y="100" width="15" height="40" rx="7" fill="#2B6CC4" />

      <!-- Pantalla (Cara) -->
      <rect x="65" y="85" width="110" height="70" rx="20" fill="#D9D9D9" />
      <rect x="70" y="90" width="100" height="60" rx="15" fill="#1A1A1A" />

      <!-- Expresión Facial Dinámica -->
      <g v-html="eyes"></g>
      <g v-html="mouth"></g>

    </g>
  </svg>
</template>

<style scoped>
.lapiz-avatar {
  transition: transform 0.3s ease;
}
.lapiz-avatar:hover {
  transform: translateY(-5px);
}
</style>
