import { connectDB } from '../../utils/mongodb'
import { SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const body = await readBody(event)
  // body esperado: { studentId, prompt, canvasData?, metrics, aiReport?, duration, strokes, colorsUsed }
  const session = await SessionModel.create({ ...body, teacherId })
  return session
})
