import { connectDB } from '../../utils/mongodb'
import { StudentModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const { name, age, grade, group, avatarEmoji } = await readBody(event)
  const student = await StudentModel.create({ name, age, grade, group, avatarEmoji, teacherId })
  return student
})
