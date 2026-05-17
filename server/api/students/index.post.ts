import { connectDB } from '../../utils/mongodb'
import { StudentModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const body = await readBody(event)
  const student = await StudentModel.create({ ...body, teacherId })
  return student
})
