import { connectDB } from '../../utils/mongodb'
import { AnalysisHistory } from '../../models/AnalysisHistory'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { id } = getRouterParams(event)
  const body = await readBody(event)

  // Appendea los nuevos mensajes a la conversación existente
  const updated = await AnalysisHistory.findByIdAndUpdate(
    id,
    { $push: { conversation: { $each: body.messages } } },
    { new: true }
  )

  if (!updated) {
    throw createError({ statusCode: 404, message: 'Registro de historial no encontrado' })
  }

  return { success: true }
})
