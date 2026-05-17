import { connectDB } from '../../utils/mongodb'
import { StudentModel, SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { id } = getRouterParams(event)
  const teacherId = event.context.userId
  const student = await StudentModel.findOne({ _id: id, teacherId }).lean()
  if (!student) throw createError({ statusCode: 404, message: 'Estudiante no encontrado' })

  const sessions = await SessionModel.find({ studentId: id })
    .sort({ createdAt: -1 }).limit(20).lean()

  return { student, sessions }
})
