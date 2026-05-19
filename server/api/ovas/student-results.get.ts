import { connectDB } from '../../utils/mongodb'
import { OvaSessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { studentId } = getQuery(event)

  if (!studentId) throw createError({ statusCode: 400, message: 'studentId requerido' })

  const sessions = await OvaSessionModel.find({ studentId })
    .sort({ createdAt: -1 })
    .lean()

  return { sessions }
})
