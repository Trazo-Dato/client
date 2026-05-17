import { connectDB } from '../../utils/mongodb'
import { SessionModel, StudentModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const body = await readBody(event)
  // Verificar que el estudiante pertenece al docente autenticado
  const student = await StudentModel.findOne({ _id: body.studentId, teacherId }).lean()
  if (!student) throw createError({ statusCode: 403, message: 'Estudiante no pertenece a este docente' })
  // body esperado: { studentId, prompt, canvasData?, metrics, aiReport?, duration, strokes, colorsUsed }
  const session = await SessionModel.create({ ...body, teacherId })
  return session
})
