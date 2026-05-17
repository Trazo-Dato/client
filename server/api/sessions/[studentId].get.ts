import { connectDB } from '../../utils/mongodb'
import { SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { studentId } = getRouterParams(event)
  const teacherId = event.context.userId
  const sessions = await SessionModel.find({ studentId, teacherId })
    .sort({ createdAt: -1 }).lean()
  return sessions
})
