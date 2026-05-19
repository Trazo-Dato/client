import { connectDB } from '../../utils/mongodb'
import { OvaProgressModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const records = await OvaProgressModel.find({ teacherId }).lean()
  return { progress: records }
})
