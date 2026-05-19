<!-- app/pages/contenidos/index.vue -->
<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Contenidos — Trazo & Dato IA' })

const lowenfeldStages = [
  {
    name: 'Garabateo Desordenado',
    age: '2-3 años',
    icon: '〰️',
    color: '#3b82f6',
    desc: 'El niño realiza movimientos amplios sin control visual. Los trazos no tienen intención representativa; son la expresión pura del movimiento motor.',
    indicadores: 'Presión irregular, poca ocupación del espacio, sin cierre de formas.'
  },
  {
    name: 'Garabateo Controlado',
    age: '3-4 años',
    icon: '✍️',
    color: '#8b5cf6',
    desc: 'Aparece la coordinación ojo-mano. El niño descubre que puede controlar sus movimientos y empieza a repetir patrones de trazo con intención.',
    indicadores: 'Mejora en fluidez, inicio de ocupación espacial, mayor consistencia en la presión.'
  },
  {
    name: 'Pre-narrativa',
    age: '4-5 años',
    icon: '🌟',
    color: '#db2877',
    desc: 'El niño comienza a nombrar sus dibujos. Los trazos adquieren un significado narrativo aunque no sean reconocibles para el adulto.',
    indicadores: 'Uso de varios colores, intento de cierre de formas, distribución más intencional.'
  },
  {
    name: 'Preesquemática',
    age: '5-6 años',
    icon: '🎨',
    color: '#f97316',
    desc: 'Emergen formas reconocibles. El niño dibuja figuras humanas básicas, casas, soles. Se establece una relación deliberada entre el dibujo y la realidad.',
    indicadores: 'Cierre de formas mejorado, organización espacial, riqueza cromática intencional.'
  },
]

const indicators = [
  { key: 'presion', name: 'Presión de Trazo', icon: '💪', color: '#7c3aed', desc: 'Mide la fuerza y consistencia del gesto gráfico. Una presión adecuada refleja control neuromuscular y madurez motriz fina.' },
  { key: 'espacio', name: 'Ocupación del Espacio', icon: '🗺️', color: '#2563eb', desc: 'Evalúa cómo el niño distribuye su dibujo en el plano. Refleja la organización cognitiva y la conciencia espacial.' },
  { key: 'cromatica', name: 'Riqueza Cromática', icon: '🌈', color: '#db2877', desc: 'Analiza la diversidad y el uso expresivo del color. Se relaciona con la dimensión socioemocional y la expresividad creativa.' },
  { key: 'fluidez', name: 'Fluidez del Trazo', icon: '〰️', color: '#059669', desc: 'Mide la continuidad y el control del movimiento gráfico. Trazos fluidos indican mayor coordinación visomotora.' },
  { key: 'cierre', name: 'Cierre de Formas', icon: '⭕', color: '#f97316', desc: 'Evalúa la capacidad de completar figuras cerradas. Esencial para la preescritura y el control motor fino.' },
]

const levels = [
  { name: 'Explorador Inicial', range: '0–34%', color: '#3b82f6', bg: '#eff6ff', icon: '🌱', desc: 'El estudiante está iniciando el desarrollo de la habilidad. Requiere actividades de andamiaje intensivo y refuerzo positivo constante.' },
  { name: 'Creador en Proceso', range: '35–67%', color: '#d97706', bg: '#fffbeb', icon: '🌿', desc: 'El estudiante muestra avances significativos y está consolidando la habilidad. Se beneficia de actividades de práctica guiada.' },
  { name: 'Maestro del Trazo', range: '68–100%', color: '#059669', bg: '#ecfdf5', icon: '🌳', desc: 'El estudiante ha alcanzado un nivel óptimo de desarrollo. Puede servir como modelo para sus compañeros en actividades colaborativas.' },
]
</script>

<template>
  <div class="min-h-screen pb-20" style="background:#f8f5ff">
    <div class="container mx-auto px-4 py-8 max-w-5xl">

      <!-- Hero section -->
      <div class="rounded-2xl p-8 mb-8 text-white text-center" style="background:linear-gradient(135deg,#7c3aed,#db2877)">
        <div class="text-5xl mb-3">📚</div>
        <h1 class="text-3xl font-black mb-2">Grafomotricidad Infantil</h1>
        <p class="text-purple-100 max-w-xl mx-auto">
          Marco teórico del Agente Pedagógico Trazo & Dato — fundamentado en las etapas de Viktor Lowenfeld y los Derechos Básicos de Aprendizaje del MEN Colombia.
        </p>
      </div>

      <!-- Etapas Lowenfeld -->
      <section class="mb-10">
        <h2 class="text-xl font-black mb-1" style="color:#7c3aed">Etapas de Desarrollo Gráfico</h2>
        <p class="text-sm text-gray-500 mb-5">Según Viktor Lowenfeld — referencia central del API Trazo & Dato</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="stage in lowenfeldStages" :key="stage.name"
            class="bg-white rounded-2xl p-5 border-l-4 shadow-sm"
            :style="{ borderColor: stage.color }">
            <div class="flex items-center gap-3 mb-3">
              <span class="text-3xl">{{ stage.icon }}</span>
              <div>
                <h3 class="font-black text-gray-800">{{ stage.name }}</h3>
                <span class="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                  :style="{ background: stage.color }">{{ stage.age }}</span>
              </div>
            </div>
            <p class="text-sm text-gray-600 mb-2 leading-relaxed">{{ stage.desc }}</p>
            <p class="text-xs text-gray-400 italic">📊 {{ stage.indicadores }}</p>
          </div>
        </div>
      </section>

      <!-- 5 Indicadores -->
      <section class="mb-10">
        <h2 class="text-xl font-black mb-1" style="color:#7c3aed">Los 5 Indicadores Grafomotores</h2>
        <p class="text-sm text-gray-500 mb-5">Métricas cuantitativas calculadas por el API a partir del dibujo digital (0–100%)</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="ind in indicators" :key="ind.key"
            class="bg-white rounded-2xl p-5 shadow-sm">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-2xl">{{ ind.icon }}</span>
              <h3 class="font-black text-sm" :style="{ color: ind.color }">{{ ind.name }}</h3>
            </div>
            <p class="text-sm text-gray-600 leading-relaxed">{{ ind.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Niveles -->
      <section class="mb-10">
        <h2 class="text-xl font-black mb-1" style="color:#7c3aed">Niveles de Desarrollo</h2>
        <p class="text-sm text-gray-500 mb-5">Escala de progresión usada por Dante IA para clasificar el desempeño grafomotor</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div v-for="level in levels" :key="level.name"
            class="rounded-2xl p-5 border-2 shadow-sm"
            :style="{ background: level.bg, borderColor: level.color }">
            <div class="text-3xl mb-2">{{ level.icon }}</div>
            <h3 class="font-black mb-1" :style="{ color: level.color }">{{ level.name }}</h3>
            <div class="text-xs font-bold px-2 py-0.5 rounded-full inline-block text-white mb-2"
              :style="{ background: level.color }">{{ level.range }}</div>
            <p class="text-sm text-gray-600 leading-relaxed">{{ level.desc }}</p>
          </div>
        </div>
      </section>

      <!-- DBA MEN -->
      <section>
        <h2 class="text-xl font-black mb-1" style="color:#7c3aed">Marco Curricular — DBA MEN Colombia</h2>
        <p class="text-sm text-gray-500 mb-5">Derechos Básicos de Aprendizaje relacionados con el desarrollo grafomotor en preescolar</p>
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
          <div class="space-y-4">
            <div class="flex gap-3">
              <span class="text-2xl flex-shrink-0">📝</span>
              <div>
                <p class="font-bold text-gray-800 text-sm">Control del instrumento gráfico</p>
                <p class="text-sm text-gray-600">El estudiante emplea el lápiz u otros instrumentos para realizar trazos intencionales, mostrando control progresivo en su movimiento y presión.</p>
              </div>
            </div>
            <div class="flex gap-3">
              <span class="text-2xl flex-shrink-0">🖐️</span>
              <div>
                <p class="font-bold text-gray-800 text-sm">Coordinación visomotora</p>
                <p class="text-sm text-gray-600">El estudiante coordina la mirada con el movimiento de la mano para reproducir formas, seguir trayectorias y crear composiciones en el plano gráfico.</p>
              </div>
            </div>
            <div class="flex gap-3">
              <span class="text-2xl flex-shrink-0">🎨</span>
              <div>
                <p class="font-bold text-gray-800 text-sm">Expresión plástica y creativa</p>
                <p class="text-sm text-gray-600">El estudiante utiliza el dibujo como medio de expresión personal, enriqueciendo sus producciones con variedad de colores, formas y texturas.</p>
              </div>
            </div>
          </div>
          <div class="mt-4 pt-4 border-t border-gray-100">
            <p class="text-xs text-gray-400">📖 Fuente: MEN Colombia (2014). Seguimiento al desarrollo de los niños y las niñas en la educación inicial. Documento No. 25.</p>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>
