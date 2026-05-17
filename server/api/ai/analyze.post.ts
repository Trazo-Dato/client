import { analyzeWithGemini } from '../../utils/gemini'
import { connectDB } from '../../utils/mongodb'
import { StudentModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const { studentId, metrics, prompt, canvasBase64 } = await readBody(event)

  const student = await StudentModel.findOne({ _id: studentId, teacherId }).lean()
  if (!student) throw createError({ statusCode: 404, message: 'Estudiante no encontrado' })

  const report = await analyzeWithGemini(metrics, (student as any).age, prompt ?? 'libre', canvasBase64)
  return report
})
