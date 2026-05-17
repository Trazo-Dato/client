<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const auth = useAuthStore()
const studentsStore = useStudentsStore()

const showForm = ref(false)
const newStudent = ref({ name: '', age: 4, grade: 'transicion' as const, group: 'A', avatarEmoji: '🧒' })
const creating = ref(false)
const formError = ref('')

onMounted(() => studentsStore.fetchAll(auth.token))

async function createStudent() {
  creating.value = true
  formError.value = ''
  try {
    await studentsStore.create(newStudent.value, auth.token)
    showForm.value = false
    newStudent.value = { name: '', age: 4, grade: 'transicion', group: 'A', avatarEmoji: '🧒' }
  } catch (e: any) {
    formError.value = e.data?.message ?? 'Error al crear el estudiante'
  } finally {
    creating.value = false
  }
}
</script>

<template>
  <div class="min-h-screen pb-20" style="background:#f8f5ff">
    <div class="bg-white border-b px-6 py-4 flex items-center gap-3 shadow-sm">
      <NuxtLink to="/docente" class="text-gray-400 hover:text-purple-600 transition">← Dashboard</NuxtLink>
      <h1 class="font-black text-xl" style="color:#7c3aed">Mis Estudiantes</h1>
      <button @click="showForm = !showForm"
        class="ml-auto px-4 py-2 rounded-xl font-bold text-white text-sm"
        style="background:linear-gradient(135deg,#7c3aed,#db2777)">
        + Agregar Estudiante
      </button>
    </div>

    <div class="container mx-auto px-4 py-5 max-w-4xl">
      <!-- Formulario nueva estudiante -->
      <div v-if="showForm" class="bg-white rounded-2xl p-5 shadow-sm mb-5">
        <h2 class="font-black text-gray-800 mb-4">Nuevo Estudiante</h2>
        <form @submit.prevent="createStudent" class="grid grid-cols-2 gap-3">
          <input v-model="newStudent.name" placeholder="Nombre completo" required
            class="col-span-2 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
          <div>
            <label class="text-xs text-gray-500 block mb-1">Edad</label>
            <input v-model.number="newStudent.age" type="number" min="2" max="7"
              class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">Grado</label>
            <select v-model="newStudent.grade"
              class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300">
              <option value="maternal">Maternal</option>
              <option value="jardin">Jardín</option>
              <option value="transicion">Transición</option>
            </select>
          </div>
          <input v-model="newStudent.group" placeholder="Grupo (A, B, C)" required
            class="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300" />
          <div class="flex gap-2 items-center">
            <span class="text-xs text-gray-500">Avatar:</span>
            <button v-for="e in ['🧒','👧','👦','🌟','🎨','✏️']" :key="e" type="button"
              @click="newStudent.avatarEmoji = e"
              :class="['text-xl p-1 rounded-lg transition', newStudent.avatarEmoji === e ? 'bg-purple-100 ring-2 ring-purple-400' : 'hover:bg-gray-100']">
              {{ e }}
            </button>
          </div>
          <p v-if="formError" class="col-span-2 text-red-500 text-sm">{{ formError }}</p>
          <div class="col-span-2 flex gap-2">
            <button type="submit" :disabled="creating"
              class="flex-1 py-2 rounded-xl font-bold text-white text-sm disabled:opacity-60"
              style="background:linear-gradient(135deg,#7c3aed,#db2777)">
              {{ creating ? 'Guardando...' : 'Guardar Estudiante' }}
            </button>
            <button type="button" @click="showForm = false"
              class="px-4 py-2 rounded-xl font-bold text-gray-500 border border-gray-200 text-sm hover:bg-gray-50">
              Cancelar
            </button>
          </div>
        </form>
      </div>

      <!-- Tabla de estudiantes -->
      <div class="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div v-if="studentsStore.loading" class="p-8 text-center text-gray-400">Cargando estudiantes...</div>
        <table v-else class="w-full">
          <thead class="bg-purple-50">
            <tr>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Estudiante</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Grado</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Grupo</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Nivel Gral.</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Sesiones</th>
              <th class="text-left py-2 px-4 text-xs font-bold text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <DashboardStudentRow v-for="s in studentsStore.students" :key="s._id" :student="s" />
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
