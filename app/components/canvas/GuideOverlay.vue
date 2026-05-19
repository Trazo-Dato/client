<script setup lang="ts">
const props = defineProps<{ prompt: string; visible: boolean }>()

// All shapes use fill="none" + stroke + stroke-dasharray for dashed outlines
// viewBox is 700x480; the SVG scales to fill whatever size the canvas container is
const shapes: Record<string, string> = {
  arbol: `
    <g fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <rect x="315" y="320" width="70" height="120" rx="8"/>
      <ellipse cx="350" cy="310" rx="130" ry="90"/>
      <ellipse cx="350" cy="230" rx="110" ry="80"/>
      <ellipse cx="350" cy="165" rx="85" ry="65"/>
    </g>`,
  casa: `
    <g fill="none" stroke="#db2877" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <rect x="160" y="240" width="380" height="220" rx="8"/>
      <polygon points="130,250 350,80 570,250"/>
      <rect x="290" y="340" width="120" height="120" rx="6"/>
      <rect x="190" y="280" width="80" height="70" rx="6"/>
      <rect x="430" y="280" width="80" height="70" rx="6"/>
    </g>`,
  persona: `
    <g fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <circle cx="350" cy="110" r="70"/>
      <ellipse cx="350" cy="280" rx="80" ry="100"/>
      <line x1="270" y1="220" x2="200" y2="330"/>
      <line x1="430" y1="220" x2="500" y2="330"/>
      <line x1="310" y1="370" x2="280" y2="460"/>
      <line x1="390" y1="370" x2="420" y2="460"/>
    </g>`,
  sol: `
    <g fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <circle cx="350" cy="240" r="90"/>
      <line x1="350" y1="70" x2="350" y2="130"/>
      <line x1="350" y1="350" x2="350" y2="410"/>
      <line x1="570" y1="240" x2="510" y2="240"/>
      <line x1="130" y1="240" x2="190" y2="240"/>
      <line x1="495" y1="95"  x2="452" y2="138"/>
      <line x1="205" y1="95"  x2="248" y2="138"/>
      <line x1="495" y1="385" x2="452" y2="342"/>
      <line x1="205" y1="385" x2="248" y2="342"/>
    </g>`,
  pez: `
    <g fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <ellipse cx="310" cy="240" rx="180" ry="100"/>
      <polygon points="490,240 590,150 590,330"/>
      <ellipse cx="310" cy="160" rx="55" ry="35" transform="rotate(-20 310 160)"/>
      <circle cx="170" cy="220" r="18" stroke-dasharray="4,4"/>
    </g>`,
  carro: `
    <g fill="none" stroke="#059669" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <rect x="80" y="240" width="540" height="140" rx="20"/>
      <rect x="170" y="155" width="310" height="100" rx="20"/>
      <circle cx="190" cy="390" r="50"/>
      <circle cx="510" cy="390" r="50"/>
    </g>`,
  mariposa: `
    <g fill="none" stroke="#db2877" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <ellipse cx="210" cy="180" rx="160" ry="120" transform="rotate(-15 210 180)"/>
      <ellipse cx="490" cy="180" rx="160" ry="120" transform="rotate(15 490 180)"/>
      <ellipse cx="230" cy="320" rx="120" ry="90" transform="rotate(15 230 320)"/>
      <ellipse cx="470" cy="320" rx="120" ry="90" transform="rotate(-15 470 320)"/>
      <ellipse cx="350" cy="240" rx="22" ry="95"/>
    </g>`,
  montanas: `
    <g fill="none" stroke="#6b7280" stroke-width="3" stroke-dasharray="10,6" stroke-linecap="round" opacity="0.55">
      <polygon points="200,420 420,80 640,420"/>
      <polygon points="60,420 260,160 460,420"/>
    </g>`,
  libre: '',
}
</script>

<template>
  <Transition name="fade">
    <svg
      v-if="visible && props.prompt !== 'libre' && shapes[props.prompt]"
      class="absolute inset-0 pointer-events-none w-full h-full"
      style="z-index: 10;"
      viewBox="0 0 700 480"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      v-html="shapes[props.prompt]"
    />
  </Transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
