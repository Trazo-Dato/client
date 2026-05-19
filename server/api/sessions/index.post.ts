import { connectDB } from '../../utils/mongodb'
import { SessionModel, StudentModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const body = await readBody(event)
  const { studentId, prompt, canvasBase64, canvasData, metrics, aiReport, duration, strokes, colorsUsed } = body
  const student = await StudentModel.findOne({ _id: studentId, teacherId }).lean()
  if (!student) throw createError({ statusCode: 403, message: 'Estudiante no pertenece a este docente' })
  const session = await SessionModel.create({
    studentId, teacherId, prompt,
    canvasData: canvasData ?? canvasBase64,
    metrics, aiReport,
    duration: duration ?? 0, strokes, colorsUsed
  })
  return session
})
