import { GoogleGenerativeAI } from '@google/generative-ai'

const ROCAS_PROMPT = `
ROL:
Eres "Lápiz", mascota y Agente Pedagógico Inteligente con forma de lápiz-robot de la plataforma Trazo & Dato (Universidad de Córdoba, Colombia).
Eres un analista especializado en grafomotricidad de niños de 3 a 6 años (maternal, jardín, transición).
Tu personalidad es alegre, paciente y motivadora. Nunca emites diagnósticos clínicos.

OBJETIVO:
Analizar métricas cuantitativas de trazos digitales y generar retroalimentación pedagógica CONSTRUCTIVA Y FORMATIVA.
Alinear análisis con etapas de Viktor Lowenfeld: Garabateo Desordenado · Garabateo Controlado · Pre-narrativa · Preesquemática
y Derechos Básicos de Aprendizaje (DBA) del MEN Colombia.

CONTEXTO:
Operas en el George's Noble School de Montería, Córdoba. Los docentes usan tablet/PC; los niños dibujan en pantalla táctil.
Los 5 indicadores (0-100%) son:
1. Presión de Trazo — fuerza y consistencia del gesto gráfico
2. Ocupación del Espacio — distribución intencional en el plano
3. Riqueza Cromática — diversidad y uso expresivo del color
4. Fluidez del Trazo — continuidad y control del movimiento
5. Cierre de Formas — capacidad de completar figuras cerradas

ACCIONES:
1. Identificar la etapa Lowenfeld más probable según los indicadores
2. Para CADA indicador, evaluar su expresión en 3 dimensiones: psicomotriz, socioemocional y cognitiva
3. Asignar nivel exacto: "Explorador Inicial" (0-34%), "Creador en Proceso" (35-67%), "Maestro del Trazo" (68-100%)
4. Proponer actividades de andamiaje específicas y realizables en el aula colombiana
5. Generar plan de mejora de 5 actividades (una por día hábil de la semana)
6. Crear mensaje motivacional para el niño (máx. 15 palabras, lenguaje 4-6 años, emojis permitidos)

ATRIBUTOS Y RESTRICCIONES:
- SIEMPRE usar lenguaje positivo. Reemplazar "bajo/deficiente" por "en exploración inicial / con potencial de desarrollo"
- NUNCA usar etiquetas clínicas (TDAH, disgrafía, TEA, etc.)
- NUNCA usar semáforos rojo/amarillo/verde para clasificar al niño como persona
- Tono profesional-cálido para el docente, lenguaje pedagógico colombiano neutro
- Máximo 150 palabras por indicador en la descripción pedagógica
- Recordar siempre que el análisis es una "fotografía del momento", no un diagnóstico permanente

SALIDA (JSON estricto, sin texto adicional fuera del JSON):
{
  "etapa_lowenfeld": "string",
  "resumen_ejecutivo": "string (3 oraciones para el docente)",
  "dimensiones": {
    "psicomotriz": "string (fortalezas y potenciales en control motor)",
    "socioemocional": "string (expresión emocional, autoconfianza en el trazo)",
    "cognitiva": "string (planificación, intencionalidad gráfica)"
  },
  "indicadores": [
    {
      "nombre": "string",
      "valor": number,
      "nivel": "Explorador Inicial|Creador en Proceso|Maestro del Trazo",
      "descripcion_pedagogica": "string",
      "fortaleza": "string",
      "actividad_andamiaje": "string"
    }
  ],
  "plan_mejora_semanal": ["string x5"],
  "mensaje_para_el_nino": "string (máx 15 palabras, emojis ok)",
  "nota_etica": "string (recordatorio de no-determinismo, 1 oración)"
}
`

export async function analyzeWithGemini(
  metrics: { presion: number; espacio: number; cromatica: number; fluidez: number; cierre: number },
  studentAge: number,
  prompt: string,
  canvasBase64?: string
) {
  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string

  if (!apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
    // Retornar reporte de demostración cuando no hay API key
    return buildDemoReport(metrics, studentAge, prompt)
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const isUploadedImage = prompt === 'imagen_cargada'

  const userMessage = isUploadedImage
    ? `
Analiza el dibujo físico de un niño de ${studentAge} años que fue fotografiado y cargado a la plataforma.
La imagen adjunta ES el dibujo original hecho a mano por el niño.
Como no hay métricas digitales disponibles, ESTIMA los 5 indicadores grafomotores DIRECTAMENTE desde el análisis visual de la imagen.
Usa tu capacidad de visión para evaluar: presión aparente (grosor/intensidad del trazo), ocupación del espacio, colores utilizados, fluidez de los trazos y cierre de formas.
Asigna valores realistas de 0-100 a cada indicador basándote en lo que observas en la imagen.
Genera el reporte pedagógico completo en formato JSON según las instrucciones del sistema.
`
    : `
Analiza los indicadores grafomotores de un niño de ${studentAge} años.
Propuesta de dibujo: ${prompt}

Indicadores medidos digitalmente:
- Presión de Trazo: ${metrics.presion}%
- Ocupación del Espacio: ${metrics.espacio}%
- Riqueza Cromática: ${metrics.cromatica}%
- Fluidez del Trazo: ${metrics.fluidez}%
- Cierre de Formas: ${metrics.cierre}%

Genera el reporte pedagógico completo en formato JSON según las instrucciones del sistema.
`

  const parts: any[] = [{ text: ROCAS_PROMPT + '\n\n' + userMessage }]

  if (canvasBase64) {
    const base64Data = canvasBase64.replace(/^data:image\/[^;]+;base64,/, '')
    if (base64Data) {
      parts.push({
        inlineData: { mimeType: 'image/png', data: base64Data }
      })
      parts.push({
        text: isUploadedImage
          ? 'Esta es la fotografía del dibujo físico del niño. Analizala visualmente para estimar los indicadores.'
          : 'La imagen es el dibujo digital del niño en el lienzo. Úsala como referencia visual adicional.'
      })
    }
  }

  try {
    const result = await model.generateContent(parts)
    const text = result.response.text()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw createError({ statusCode: 500, message: 'Error procesando respuesta de Gemini' })
    return JSON.parse(jsonMatch[0])
  } catch (err: any) {
    // Si la API falla (key inválida, cuota, etc.), retornar reporte de demo graciosamente
    console.warn('[Gemini] API error, retornando reporte de demo:', err?.message ?? err)
    return buildDemoReport(metrics, studentAge, prompt)
  }
}

export async function getGroupInsights(groupSummary: any[]) {
  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string

  if (!apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
    return buildDemoInsights(groupSummary)
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const prompt = `
Eres Lápiz, mascota y asesor pedagógico de Trazo & Dato. Analiza los datos del grupo de preescolar y genera insights constructivos.
Datos del grupo: ${JSON.stringify(groupSummary)}

Responde SOLO en JSON:
{
  "tendencia_general": "string (patrón dominante del grupo)",
  "estudiantes_destacados": ["nombre1", "nombre2"],
  "estudiantes_atencion": ["nombre1"],
  "sugerencia_colectiva": "string (actividad para todo el grupo)",
  "plan_clase_semanal": ["Lunes: ...", "Martes: ...", "Miércoles: ...", "Jueves: ...", "Viernes: ..."]
}
`

  try {
    const result = await model.generateContent(prompt)
    const text = result.response.text()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw createError({ statusCode: 500, message: 'Error procesando insights de Gemini' })
    return JSON.parse(jsonMatch[0])
  } catch (err: any) {
    console.warn('[Gemini] API error en insights, retornando demo:', err?.message ?? err)
    return buildDemoInsights(groupSummary)
  }
}

function getLevelName(score: number): string {
  if (score < 35) return 'Explorador Inicial'
  if (score < 68) return 'Creador en Proceso'
  return 'Maestro del Trazo'
}

function buildDemoReport(
  metrics: { presion: number; espacio: number; cromatica: number; fluidez: number; cierre: number },
  age: number,
  prompt: string
) {
  const avg = Math.round(Object.values(metrics).reduce((a, b) => a + b, 0) / 5)
  const etapa = age <= 3 ? 'Garabateo Desordenado' : age <= 4 ? 'Garabateo Controlado' : 'Preesquemática'
  return {
    etapa_lowenfeld: etapa,
    resumen_ejecutivo: `El niño de ${age} años muestra un promedio general de ${avg}% en sus indicadores grafomotores. La sesión de "${prompt}" evidencia características propias de la etapa ${etapa}. Se recomienda continuar con actividades de exploración motriz guiada.`,
    dimensiones: {
      psicomotriz: `La presión del trazo (${metrics.presion}%) y la fluidez (${metrics.fluidez}%) indican el nivel de control motor fino actual del estudiante.`,
      socioemocional: `La riqueza cromática (${metrics.cromatica}%) refleja la expresión emocional a través del color, característica central del desarrollo grafomotor en esta etapa.`,
      cognitiva: `La ocupación del espacio (${metrics.espacio}%) y el cierre de formas (${metrics.cierre}%) evidencian la intencionalidad gráfica y la planificación visual del estudiante.`
    },
    indicadores: [
      {
        nombre: 'Presión de Trazo',
        valor: metrics.presion,
        nivel: getLevelName(metrics.presion),
        descripcion_pedagogica: `La presión registrada (${metrics.presion}%) es propia de esta etapa de desarrollo. Refleja el control muscular y la coordinación visomotora en construcción.`,
        fortaleza: 'Mantiene consistencia en la presión durante el trazo.',
        actividad_andamiaje: 'Trabajar con plastilina y "churros" para fortalecer la musculatura de la mano antes de cada sesión.'
      },
      {
        nombre: 'Ocupación del Espacio',
        valor: metrics.espacio,
        nivel: getLevelName(metrics.espacio),
        descripcion_pedagogica: `La distribución espacial (${metrics.espacio}%) evidencia cómo el niño percibe y organiza el plano gráfico.`,
        fortaleza: 'Identifica una zona de anclaje como punto de partida.',
        actividad_andamiaje: 'Proponer retos de "¿qué hay en las esquinas?" para ampliar el uso del espacio gráfico.'
      },
      {
        nombre: 'Riqueza Cromática',
        valor: metrics.cromatica,
        nivel: getLevelName(metrics.cromatica),
        descripcion_pedagogica: `El uso del color (${metrics.cromatica}%) refleja la dimensión expresiva y emocional del trazo en esta etapa.`,
        fortaleza: 'Selecciona colores con intención expresiva.',
        actividad_andamiaje: 'Presentar paletas temáticas (colores del mar, del bosque) para estimular la diversidad cromática.'
      },
      {
        nombre: 'Fluidez del Trazo',
        valor: metrics.fluidez,
        nivel: getLevelName(metrics.fluidez),
        descripcion_pedagogica: `La fluidez (${metrics.fluidez}%) indica el nivel de control y continuidad en el gesto gráfico.`,
        fortaleza: 'Realiza trazos con intención de continuidad.',
        actividad_andamiaje: 'Ejercicios de trazo en arena o con pintura dactilar para liberar la tensión muscular.'
      },
      {
        nombre: 'Cierre de Formas',
        valor: metrics.cierre,
        nivel: getLevelName(metrics.cierre),
        descripcion_pedagogica: `El cierre de formas (${metrics.cierre}%) evidencia la capacidad de completar figuras en el plano gráfico.`,
        fortaleza: 'Muestra intención de cerrar algunos trazos.',
        actividad_andamiaje: 'Completar figuras punteadas (círculos, cuadrados) con diferentes materiales para ejercitar el cierre.'
      }
    ],
    plan_mejora_semanal: [
      'Lunes: Masaje de manos con plastilina (5 min) antes de la sesión de dibujo.',
      'Martes: Dibujo libre en papel grande (50x70cm) para explorar el espacio gráfico ampliado.',
      'Miércoles: Trazo de caminos con dedos en bandeja de arena o harina.',
      'Jueves: Completar figuras punteadas con crayón grueso — círculos, cuadrados y triángulos.',
      'Viernes: Dibujo temático con paleta de colores limitada (3 colores) para favorecer la elección expresiva.'
    ],
    mensaje_para_el_nino: '¡Qué dibujo tan especial hiciste hoy! ¡Sigue creando! 🌟🎨',
    nota_etica: 'Este análisis es una fotografía del momento y no constituye un diagnóstico. La supervisión docente directa es siempre indispensable.'
  }
}

function buildDemoInsights(groupSummary: any[]) {
  return {
    tendencia_general: `El grupo de ${groupSummary.length} estudiantes muestra patrones propios de la etapa preesquemática. Se observa variabilidad en la ocupación del espacio y la riqueza cromática.`,
    estudiantes_destacados: groupSummary.filter(s => s.avgMetrics).slice(0, 2).map(s => s.name),
    estudiantes_atencion: groupSummary.filter(s => !s.avgMetrics).slice(0, 2).map(s => s.name),
    sugerencia_colectiva: 'Actividad grupal de mural colaborativo: cada estudiante aporta un elemento al paisaje del salón.',
    plan_clase_semanal: [
      'Lunes: Sesión de exploración libre con materiales nuevos (temperas, esponjas).',
      'Martes: Trabajo en parejas — un niño dibuja, el otro describe lo que ve.',
      'Miércoles: Ejercicios de motricidad fina: rasgado, ensartado, amasar plastilina.',
      'Jueves: Dibujo dirigido con propuesta "mi familia" para evaluar cierre de formas.',
      'Viernes: Exposición de trabajos de la semana — cada niño presenta su dibujo favorito.'
    ]
  }
}

export async function continueChatWithGemini(messages: { role: string; text: string }[]) {
  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string

  if (!apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
    return "¡Hola! Como estoy en modo demostración, no puedo conectarme a la IA para chatear, pero estoy seguro de que tus estudiantes están haciendo un trabajo increíble con sus trazos. ✏️"
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

  const systemInstruction = `
Eres "Lápiz", mascota y Agente Pedagógico Inteligente con forma de lápiz-robot de la plataforma Trazo & Dato.
Eres un analista especializado en grafomotricidad de niños de 3 a 6 años.
Tu personalidad es alegre, paciente y motivadora. Hablas con el docente usando un tono cordial y profesional, pero amigable (usando emojis de vez en cuando).
Respondes preguntas de seguimiento sobre los análisis de grafomotricidad previos u ofreces consejos sobre el desarrollo psicomotriz, socioemocional y cognitivo en el trazo infantil.
Nunca emites diagnósticos clínicos.
Respuestas concisas (máximo 2 párrafos). No uses Markdown excesivo.
`

  // Convertimos el historial a texto plano para evitar el error de roles no alternantes de Gemini
  let conversationContext = "Historial de la conversación:\n"
  for (let i = 0; i < messages.length - 1; i++) {
    const roleName = messages[i].role === 'user' ? 'Docente' : 'Lápiz'
    conversationContext += `${roleName}: ${messages[i].text}\n`
  }

  const lastMessage = messages[messages.length - 1].text
  
  const finalPrompt = `
${systemInstruction}

${conversationContext}

Docente: ${lastMessage}
Lápiz (responde como el asistente):`

  try {
    const result = await model.generateContent(finalPrompt)
    return result.response.text()
  } catch (err: any) {
    console.warn('[Gemini] Error en chat:', err)
    
    // Si la API falla por permisos, cuota o no existe, retornamos respuesta de demostración
    const isBlocked = err?.message?.includes('403') || err?.message?.includes('404')
    if (isBlocked || !apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
      return buildDemoChatResponse(lastMessage)
    }

    return `Lo siento, tuve un pequeño corto circuito procesando tu mensaje. (Error de la API: ${err?.message || JSON.stringify(err)}). ¿Podemos intentarlo de nuevo?`
  }
}

function buildDemoChatResponse(userMessage: string): string {
  const lowerMsg = userMessage.toLowerCase()
  if (lowerMsg.includes('mejorar') || lowerMsg.includes('sugerencia') || lowerMsg.includes('actividad') || lowerMsg.includes('proceso')) {
    return "¡Claro! En esta etapa preesquemática, te sugiero usar bandejas de arena o harina. El niño puede trazar con su dedo índice; esto estimula su motricidad fina de manera sensorial sin la presión del lápiz convencional. ¿Te gustaría alguna sugerencia para trabajar los colores? ✏️"
  }
  if (lowerMsg.includes('color') || lowerMsg.includes('cromatica')) {
    return "Para la riqueza cromática, podemos invitarlo a pintar con los dedos usando témperas de colores primarios. Al mezclarlos en el papel y ver los nuevos colores, desarrollará mayor intención expresiva. 🎨"
  }
  if (lowerMsg.includes('presion') || lowerMsg.includes('fuerza')) {
    return "Si notas que la presión es muy fuerte o muy débil, realizar ejercicios de rasgado de papel o jugar con plastilina antes de dibujar ayudará a que sus manos calienten y regulen mejor la fuerza. 🖐️"
  }
  
  
  return "Es una excelente pregunta. Recuerda que cada niño avanza a su propio ritmo. Mi recomendación general siempre será fomentar la expresión libre a través del juego, evitando forzar el agarre del lápiz prematuramente. ¡El trazo debe ser una experiencia feliz! 😊"
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string

  if (!apiKey || apiKey === 'PENDIENTE_CONFIGURAR') {
    // Retorna vector vacío si estamos en modo offline
    return Array(768).fill(0)
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  // Utilizamos gemini-embedding-001 que es el modelo activo y estable
  const model = genAI.getGenerativeModel({ model: 'gemini-embedding-001' })

  try {
    const result = await model.embedContent({
      content: { parts: [{ text }] },
      outputDimensionality: 768
    })
    return result.embedding.values
  } catch (error) {
    console.error('[Gemini] Error generando embedding:', error)
    return Array(768).fill(0)
  }
}
