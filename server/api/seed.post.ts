// server/api/seed.post.ts
import { connectDB } from '../utils/mongodb'
import { StudentModel, SessionModel } from '../utils/models'

const DEMO_STUDENTS = [
  {
    name: 'María García',
    age: 6,
    grade: 'transicion',
    group: 'A',
    avatarEmoji: '🌟',
    sessions: [
      {
        prompt: 'libre',
        metrics: { presion: 82, espacio: 78, cromatica: 90, fluidez: 75, cierre: 71 },
        strokes: 45, colorsUsed: 8,
        aiReport: {
          etapa_lowenfeld: 'Preesquemática',
          resumen_ejecutivo: 'María demuestra un nivel sobresaliente en riqueza cromática y una excelente presión de trazo. Su disposición espacial refleja intencionalidad gráfica clara, propia de la etapa preesquemática avanzada.',
          dimensiones: {
            psicomotriz: 'Control motor fino bien desarrollado. Presión consistente y fluida en el trazo.',
            socioemocional: 'Alta expresividad cromática que refleja confianza y disfrute en la actividad gráfica.',
            cognitiva: 'Planificación espacial deliberada. Distribución intencional de los elementos en el plano.'
          },
          indicadores: [
            { nombre: 'Presión de Trazo', valor: 82, nivel: 'Maestro del Trazo', descripcion_pedagogica: 'Excelente control de la presión gráfica. Sus trazos muestran consistencia y seguridad.', fortaleza: 'Control neuromuscular desarrollado.', actividad_andamiaje: 'Explorar diferentes superficies (arena, papel texturado) para enriquecer la experiencia sensorial del trazo.' },
            { nombre: 'Ocupación del Espacio', valor: 78, nivel: 'Maestro del Trazo', descripcion_pedagogica: 'Organización espacial intencional. Distribuye los elementos de forma equilibrada.', fortaleza: 'Conciencia espacial desarrollada.', actividad_andamiaje: 'Ejercicios de composición en formatos grandes (papel periódico) para ampliar la conciencia del plano.' },
            { nombre: 'Riqueza Cromática', valor: 90, nivel: 'Maestro del Trazo', descripcion_pedagogica: 'Uso expresivo y variado del color. Demuestra autonomía cromática destacada.', fortaleza: 'Expresividad colorimétrica excepcional.', actividad_andamiaje: 'Introducir técnicas mixtas (acuarela + lápiz) para ampliar el vocabulario cromático.' },
            { nombre: 'Fluidez del Trazo', valor: 75, nivel: 'Maestro del Trazo', descripcion_pedagogica: 'Trazos continuos y seguros. Buen control del movimiento gráfico.', fortaleza: 'Coordinación visomotora bien desarrollada.', actividad_andamiaje: 'Ejercicios de caligrafía ornamental para perfeccionar la fluidez.' },
            { nombre: 'Cierre de Formas', valor: 71, nivel: 'Maestro del Trazo', descripcion_pedagogica: 'Cierre de formas logrado en la mayoría de los trazos. Base sólida para la preescritura.', fortaleza: 'Capacidad de completar figuras cerradas.', actividad_andamiaje: 'Prácticas de trazado de figuras geométricas simples con guía.' }
          ],
          plan_mejora_semanal: [
            'Lunes: Dibujar 3 figuras diferentes usando solo líneas curvas.',
            'Martes: Crear un collage con papeles de colores y trazar su contorno.',
            'Miércoles: Practicar espirales de diferentes tamaños.',
            'Jueves: Dibujar una historia en 4 cuadros.',
            'Viernes: Decorar letras grandes con patrones de colores.'
          ],
          mensaje_para_el_nino: '¡Eres una artista increíble! Tu dibujo está lleno de colores ✨🌈',
          nota_etica: 'Este análisis refleja el desempeño de hoy y sirve como punto de partida formativo, no como diagnóstico permanente.'
        }
      },
      {
        prompt: 'arbol',
        metrics: { presion: 85, espacio: 80, cromatica: 88, fluidez: 79, cierre: 74 },
        strokes: 38, colorsUsed: 7,
        aiReport: null
      }
    ]
  },
  {
    name: 'Carlos López',
    age: 5,
    grade: 'jardin',
    group: 'B',
    avatarEmoji: '🚀',
    sessions: [
      {
        prompt: 'libre',
        metrics: { presion: 52, espacio: 48, cromatica: 65, fluidez: 44, cierre: 38 },
        strokes: 28, colorsUsed: 5,
        aiReport: {
          etapa_lowenfeld: 'Pre-narrativa',
          resumen_ejecutivo: 'Carlos se encuentra en la etapa pre-narrativa, mostrando avances en riqueza cromática mientras consolida el control del trazo. Sus producciones revelan intención narrativa emergente con potencial significativo de desarrollo.',
          dimensiones: {
            psicomotriz: 'Control motor en proceso de consolidación. Se observan avances en la regulación de la presión.',
            socioemocional: 'Buena disposición hacia la actividad. La variedad cromática sugiere expresividad emocional en exploración.',
            cognitiva: 'Inicio de planificación espacial. Comenzando a organizar los elementos en el plano con intención.'
          },
          indicadores: [
            { nombre: 'Presión de Trazo', valor: 52, nivel: 'Creador en Proceso', descripcion_pedagogica: 'Presión variable con tendencia a la mejora. Está consolidando el control neuromuscular.', fortaleza: 'Muestra regulación progresiva de la fuerza del trazo.', actividad_andamiaje: 'Ejercicios con arcilla para fortalecer los músculos de la mano antes de dibujar.' },
            { nombre: 'Ocupación del Espacio', valor: 48, nivel: 'Creador en Proceso', descripcion_pedagogica: 'Distribución espacial en exploración. Tiende a concentrar el dibujo en el centro.', fortaleza: 'Identifica el centro del plano como referencia.', actividad_andamiaje: 'Juegos de orientación espacial en papel grande: arriba, abajo, izquierda, derecha.' },
            { nombre: 'Riqueza Cromática', valor: 65, nivel: 'Creador en Proceso', descripcion_pedagogica: 'Buen uso del color con variedad notable. Su punto más fuerte en esta sesión.', fortaleza: 'Iniciativa cromática y diversidad de colores.', actividad_andamiaje: 'Actividades de mezcla de colores primarios para descubrir colores secundarios.' },
            { nombre: 'Fluidez del Trazo', valor: 44, nivel: 'Creador en Proceso', descripcion_pedagogica: 'Trazos con algunas interrupciones. Está desarrollando la continuidad del movimiento.', fortaleza: 'Intención de trazar sin levantar el lápiz.', actividad_andamiaje: 'Ejercicios de laberintos y caminos de puntos para practicar la continuidad.' },
            { nombre: 'Cierre de Formas', valor: 38, nivel: 'Creador en Proceso', descripcion_pedagogica: 'El cierre de formas está emergiendo. Es un área clave para trabajar en las próximas sesiones.', fortaleza: 'Intento de completar algunas formas.', actividad_andamiaje: 'Completar figuras incompletas: círculos, cuadrados y triángulos con el punto de cierre marcado.' }
          ],
          plan_mejora_semanal: [
            'Lunes: Recorrer con el dedo caminos de diferentes formas en papel.',
            'Martes: Dibujar ondas y espirales siguiendo puntitos guía.',
            'Miércoles: Completar figuras con el punto de cierre marcado con un punto rojo.',
            'Jueves: Pintar dentro de siluetas grandes con diferentes colores.',
            'Viernes: Crear un dibujo libre usando solo figuras cerradas.'
          ],
          mensaje_para_el_nino: '¡Carlos, tu dibujo tiene muchos colores bonitos! 🚀🌈 ¡Sigue así!',
          nota_etica: 'Este análisis es una fotografía del momento actual y sirve para orientar el acompañamiento pedagógico, no para etiquetar al estudiante.'
        }
      },
      {
        prompt: 'sol',
        metrics: { presion: 55, espacio: 50, cromatica: 68, fluidez: 46, cierre: 42 },
        strokes: 22, colorsUsed: 4,
        aiReport: null
      }
    ]
  },
  {
    name: 'Sofía Rodríguez',
    age: 4,
    grade: 'maternal',
    group: 'A',
    avatarEmoji: '🦋',
    sessions: [
      {
        prompt: 'libre',
        metrics: { presion: 28, espacio: 22, cromatica: 35, fluidez: 25, cierre: 18 },
        strokes: 15, colorsUsed: 3,
        aiReport: {
          etapa_lowenfeld: 'Garabateo Controlado',
          resumen_ejecutivo: 'Sofía se encuentra en la etapa de garabateo controlado, donde el control visual del trazo está emergiendo. Sus producciones reflejan el desarrollo natural para su edad y constituyen una base valiosa para el futuro desarrollo grafomotor.',
          dimensiones: {
            psicomotriz: 'Motricidad fina en etapa inicial. Los movimientos amplios son propios del desarrollo esperado para los 4 años.',
            socioemocional: 'Actitud positiva y curiosidad ante la actividad. La exploración libre es fundamental en esta etapa.',
            cognitiva: 'Inicio de la intencionalidad gráfica. Comienza a relacionar el movimiento con la marca dejada en el papel.'
          },
          indicadores: [
            { nombre: 'Presión de Trazo', valor: 28, nivel: 'Explorador Inicial', descripcion_pedagogica: 'Presión irregular con tendencia suave, característica del garabateo controlado. Es esperable para su edad.', fortaleza: 'Movimiento espontáneo y expresivo sin inhibiciones.', actividad_andamiaje: 'Juegos de plastilina y arcilla para fortalecer la pinza y el agarre del lápiz.' },
            { nombre: 'Ocupación del Espacio', valor: 22, nivel: 'Explorador Inicial', descripcion_pedagogica: 'Ocupa principalmente el centro del papel con trazos concentrados. Es la exploración inicial del plano.', fortaleza: 'Identifica el papel como espacio de expresión.', actividad_andamiaje: 'Actividades en papelógrafo grande para explorar el espacio amplio con movimientos del brazo.' },
            { nombre: 'Riqueza Cromática', valor: 35, nivel: 'Explorador Inicial', descripcion_pedagogica: 'Usa pocos colores pero los elige con intención. Es el inicio de la selección cromática consciente.', fortaleza: 'Preferencia cromática identificable.', actividad_andamiaje: 'Presentar cajas de colores ordenadas por tono para estimular la exploración cromática.' },
            { nombre: 'Fluidez del Trazo', valor: 25, nivel: 'Explorador Inicial', descripcion_pedagogica: 'Trazos cortos con frecuentes interrupciones. Característico del garabateo controlado en desarrollo.', fortaleza: 'Intención de repetir patrones de trazo.', actividad_andamiaje: 'Trazar caminos largos con el dedo sobre arena o harina antes de pasar al papel.' },
            { nombre: 'Cierre de Formas', valor: 18, nivel: 'Explorador Inicial', descripcion_pedagogica: 'El cierre de formas está emergiendo. Es completamente esperable en esta etapa de desarrollo.', fortaleza: 'Curiosidad por cerrar algunos trazos.', actividad_andamiaje: 'Juegos con formas encajables y puzzles para desarrollar la percepción del cierre.' }
          ],
          plan_mejora_semanal: [
            'Lunes: Juego libre con arcilla: aplanar, rodar y hacer bolitas.',
            'Martes: Dibujar con los dedos sobre arena en una bandeja.',
            'Miércoles: Colorear figuras grandes con pintura de dedos.',
            'Jueves: Trazar caminos entre dos puntos con el dedo.',
            'Viernes: Exploración libre con pinceles gruesos y pintura.'
          ],
          mensaje_para_el_nino: '¡Sofía, qué bonito dibujo! 🦋 ¡Eres una artista muy especial!',
          nota_etica: 'El análisis de Sofía considera su etapa de desarrollo esperada para los 4 años. Todas sus producciones son valiosas y forman parte de su proceso natural de maduración grafomotora.'
        }
      },
      {
        prompt: 'libre',
        metrics: { presion: 30, espacio: 25, cromatica: 38, fluidez: 28, cierre: 20 },
        strokes: 18, colorsUsed: 3,
        aiReport: null
      }
    ]
  }
]

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId

  // Remove existing demo students for this teacher (idempotent)
  const existing = await StudentModel.find({
    teacherId,
    name: { $in: DEMO_STUDENTS.map(s => s.name) }
  }).lean()
  const existingIds = existing.map((s: any) => s._id)
  if (existingIds.length) {
    await SessionModel.deleteMany({ studentId: { $in: existingIds } })
    await StudentModel.deleteMany({ _id: { $in: existingIds } })
  }

  const created = []
  for (const demo of DEMO_STUDENTS) {
    const { sessions, ...studentData } = demo
    const student = await StudentModel.create({ ...studentData, teacherId })
    for (const session of sessions) {
      const createdAt = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
      await SessionModel.create({
        studentId: student._id,
        teacherId,
        createdAt,
        duration: Math.floor(Math.random() * 600 + 300),
        ...session
      })
    }
    created.push(student.name)
  }

  return { ok: true, created }
})
