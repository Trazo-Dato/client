import { connectDB } from '../../utils/mongodb'
import { SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { studentId } = getRouterParams(event)
  const sessions = await SessionModel.find({ studentId })
    .sort({ createdAt: -1 }).lean()
  return sessions
})
