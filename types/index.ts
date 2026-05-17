export interface User {
  _id: string
  email: string
  name: string
  role: 'teacher' | 'admin'
}

export interface Student {
  _id: string
  name: string
  age: number
  grade: string   // 'maternal' | 'jardin' | 'transicion'
  group: string   // 'A' | 'B' | 'C'
  teacherId: string
  avatarEmoji?: string
  createdAt: string
}

export interface DrawingMetrics {
  presion: number    // 0-100
  espacio: number    // 0-100
  cromatica: number  // 0-100
  fluidez: number    // 0-100
  cierre: number     // 0-100
}

export interface Session {
  _id: string
  studentId: string
  prompt: string
  metrics: DrawingMetrics
  canvasData?: string   // base64 PNG
  aiReport?: PedagogicalReport
  duration: number      // segundos
  strokes: number
  colorsUsed: number
  createdAt: string
}

export interface IndicatorReport {
  nombre: string
  valor: number
  nivel: 'Explorador Inicial' | 'Creador en Proceso' | 'Maestro del Trazo'
  descripcion_pedagogica: string
  fortaleza: string
  actividad_andamiaje: string
}

export interface PedagogicalReport {
  etapa_lowenfeld: string
  resumen_ejecutivo: string
  dimensiones: {
    psicomotriz: string
    socioemocional: string
    cognitiva: string
  }
  indicadores: IndicatorReport[]
  plan_mejora_semanal: string[]  // 5 actividades, una por día
  mensaje_para_el_nino: string
  nota_etica: string
}

export interface GroupInsights {
  tendencia_general: string
  estudiantes_destacados: string[]
  estudiantes_atencion: string[]
  sugerencia_colectiva: string
  plan_clase_semanal: string[]
}
