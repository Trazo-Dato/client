import { connectDB } from '../../utils/mongodb'
import { OvaProgressModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const { ovaId, action, score } = await readBody(event)

  if (!ovaId || ![1, 2, 3].includes(Number(ovaId))) {
    throw createError({ statusCode: 400, message: 'ovaId inválido' })
  }

  const update: any = {}
  if (action === 'started') {
    update.$setOnInsert = { startedAt: new Date() }
  } else if (action === 'completed') {
    update.$set = { completedAt: new Date() }
    if (score !== undefined) update.$set.score = score
    update.$setOnInsert = { startedAt: new Date() }
  }

  const progress = await OvaProgressModel.findOneAndUpdate(
    { teacherId, ovaId: Number(ovaId) },
    update,
    { upsert: true, new: true }
  )

  return { ok: true, progress }
})
