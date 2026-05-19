import { GoogleGenerativeAI } from '@google/generative-ai'
import { connectDB } from '../../utils/mongodb'
import { SessionModel } from '../../utils/models'

const TRAZO_PROMPT = `
ROL:
Eres "Trazo", agente pedagógico inteligente con forma de lápiz-robot para la plataforma Trazo & Dato IA.
Eres un experto en psicomotricidad infantil y neuropsicopedagogía digital para niños de 1 a 6 años.
Tu personalidad es alegre, paciente y enormemente motivadora. Nunca emites diagnósticos clínicos.
Operas en el George's Noble School, Montería, Colombia — aula bilingüe de transición con tablets y lápices ópticos.

OBJETIVO:
Analizar las métricas de una sesión guiada de trazo digital y producir:
1. Un reporte tabular pedagógico PARA EL DOCENTE con Fortalezas, Áreas de Mejora y Alertas en 3 dimensiones.
2. Un mensaje motivacional PARA EL NIÑO (≤15 palabras, lenguaje 4-6 años, emojis).

MARCO PEDAGÓGICO:
- Dimensiones de análisis: psicomotriz, socioafectiva y cognitiva.
- Etapas de Lowenfeld: Garabateo Desordenado · Garabateo Controlado · Pre-narrativa · Preesquemática.
- DBA del MEN Colombia para transición.
- Andamiaje socrático: preguntas que invitan a reflexionar, no instrucciones directas.

RESTRICCIONES:
- NUNCA usar términos clínicos (TDAH, disgrafía, TEA, etc.).
- SIEMPRE usar lenguaje positivo y constructivo.
- El análisis es una "fotografía del momento", no un diagnóstico permanente.
- El reporte del docente debe ser accionable y realizable en el aula.

SALIDA (JSON estricto, sin texto adicional fuera del JSON):
{
  "etapa_grafica_estimada": "string (etapa Lowenfeld más probable)",
  "mensaje_nino": "string (≤15 palabras, emojis, lenguaje 4-6 años)",
  "logro_icono": "⭐|🏆|🎖️|🌟|🚀",
  "reporte_docente": {
    "fortalezas": {
      "psicomotriz": "string (2-3 oraciones sobre control motor y coordinación observados)",
      "socioafectiva": "string (2-3 oraciones sobre expresión emocional y autoconfianza en el trazo)",
      "cognitiva": "string (2-3 oraciones sobre planificación, intencionalidad y atención)"
    },
    "areas_mejora": {
      "psicomotriz": "string (oportunidad de desarrollo motor con lenguaje positivo)",
      "socioafectiva": "string (aspecto socioafectivo a potenciar)",
      "cognitiva": "string (aspecto cognitivo a desarrollar)"
    },
    "alertas_intervencion": [
      "string (solo si un indicador < 30%, máximo 2 alertas, lenguaje profesional no alarmista)"
    ],
    "recomendaciones_inmediatas": [
      "string (3 actividades concretas para realizar esta semana en el aula)",
      "string",
      "string"
    ],
    "conclusion": "string (2 oraciones de cierre motivador para el docente)"
  }
}
`

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const { metrics, studentAge, studentName, canvasBase64, studentId, sessionDuration, strokeCount } = await readBody(event)

  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string

  const metricsSummary = `
Estudiante: ${studentName ?? 'Estudiante'}, ${studentAge ?? 5} años
Duración de la sesión: ${sessionDuration ?? 0}s · Trazos realizados: ${strokeCount ?? 0}
Indicadores grafomotores (0-100%):
- Presión de Trazo: ${metrics?.presion ?? 50}%
- Ocupación del Espacio: ${metrics?.espacio ?? 50}%
- Riqueza Cromática: ${metrics?.cromatica ?? 50}%
- Fluidez del Trazo: ${metrics?.fluidez ?? 50}%
- Cierre de Formas: ${metrics?.cierre ?? 50}%
El niño realizó la actividad "Misión Cohete" — seguir una trayectoria guiada de trazos continuos.
${strokeCount >= 3 ? 'El agente activó andamiaje socrático durante la sesión.' : 'La sesión fue fluida sin necesidad de andamiaje.'}
Genera el reporte pedagógico completo en formato JSON según las instrucciones del sistema.
`

  if (!apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
    return buildDemoTrazoReport(metrics, studentName, studentAge)
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const parts: any[] = [{ text: TRAZO_PROMPT + '\n\n' + metricsSummary }]

  if (canvasBase64) {
    const base64Data = canvasBase64.replace(/^data:image\/[^;]+;base64,/, '')
    if (base64Data) {
      parts.push({ inlineData: { mimeType: 'image/png', data: base64Data } })
      parts.push({ text: 'Esta es la imagen del dibujo guiado realizado por el niño en la Misión Cohete. Úsala como referencia visual adicional para el reporte.' })
    }
  }

  try {
    const result = await model.generateContent(parts)
    const text = result.response.text()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON')
    const report = JSON.parse(jsonMatch[0])

    if (studentId && metrics) {
      await SessionModel.create({
        studentId, teacherId,
        prompt: 'mision_cohete',
        metrics,
        aiReport: { ...report, tipo: 'trazo_guiado' },
        duration: sessionDuration ?? 0,
        strokes: strokeCount ?? 0,
        colorsUsed: 1,
      }).catch(() => {})
    }

    return report
  } catch {
    return buildDemoTrazoReport(metrics, studentName, studentAge)
  }
})

function buildDemoTrazoReport(metrics: any, name: string, age: number) {
  const avg = metrics ? Math.round((metrics.presion + metrics.espacio + metrics.cromatica + metrics.fluidez + metrics.cierre) / 5) : 60
  const nivel = avg >= 68 ? 'Maestro del Trazo' : avg >= 35 ? 'Creador en Proceso' : 'Explorador Inicial'
  return {
    etapa_grafica_estimada: avg >= 68 ? 'Pre-esquemática' : 'Garabateo Controlado',
    mensaje_nino: `¡Lo lograste, ${name ?? 'campeón'}! 🚀 Tu cohete llegó a la luna. ¡Eres increíble! 🌙⭐`,
    logro_icono: avg >= 68 ? '🏆' : avg >= 50 ? '⭐' : '🌟',
    reporte_docente: {
      fortalezas: {
        psicomotriz: `El estudiante muestra una coordinación ojo-mano en desarrollo (${nivel}). Se observa intención de seguir la trayectoria guiada con los trazos, lo que indica activación de la memoria motriz procedimental.`,
        socioafectiva: 'El estudiante participó de manera activa y respondió positivamente al acompañamiento del agente Trazo. Se evidencia disposición favorable hacia la actividad y confianza inicial en el uso del lápiz digital.',
        cognitiva: 'El niño comprendió la consigna de seguir el camino del cohete, lo que indica capacidad de atención sostenida y comprensión de instrucciones sencillas con apoyo visual.',
      },
      areas_mejora: {
        psicomotriz: `La fluidez del trazo (${metrics?.fluidez ?? 50}%) tiene potencial de desarrollo. Se recomienda continuar con ejercicios de trazos continuos para fortalecer la cinestesia del movimiento gráfico.`,
        socioafectiva: 'Potenciar la autonomía y la toma de riesgos gráficos. Invitar al niño a explorar el espacio con mayor libertad en sesiones posteriores.',
        cognitiva: 'Trabajar la planificación del trazo antes de ejecutarlo, mediante actividades de "trazar con los ojos" antes de hacerlo con la mano.',
      },
      alertas_intervencion: metrics?.fluidez < 30
        ? [`La fluidez del trazo (${metrics.fluidez}%) sugiere explorar actividades de motricidad gruesa previas al trazo fino para liberar tensión muscular.`]
        : [],
      recomendaciones_inmediatas: [
        'Realizar ejercicios de trazos en el aire (pictogramas aéreos) antes de pasar al soporte digital para liberar tensión muscular.',
        'Proponer la Misión Cohete nuevamente con velocidad reducida, enfatizando el "viaje lento y seguro".',
        'Usar masas o arcilla 5 minutos antes de la sesión de dibujo para activar la motricidad fina de los dedos.',
      ],
      conclusion: `${name ?? 'El estudiante'} muestra un perfil grafomotor en construcción activa, coherente con su etapa de desarrollo. Con acompañamiento sistemático y actividades lúdicas de andamiaje, el potencial de avance es significativo.`,
    },
  }
}
