import { connectDB } from '../../utils/mongodb'
import { OvaSessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const { studentId, ovaId, action, score, points, quizLevel, metrics, studentName } = await readBody(event)

  if (!studentId || !ovaId || ![1, 2, 3].includes(Number(ovaId))) {
    throw createError({ statusCode: 400, message: 'Datos inválidos' })
  }

  const session = await OvaSessionModel.create({
    studentId,
    teacherId,
    ovaId: Number(ovaId),
    action,
    score,
    points,
    quizLevel,
    metrics,
    studentName,
  })

  return { ok: true, session }
})
