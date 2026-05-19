import { continueChatWithGemini } from '../../utils/gemini'

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event)
  if (!messages || !Array.isArray(messages)) {
    throw createError({ statusCode: 400, message: 'Historial de mensajes inválido' })
  }

  // Filtrar o limpiar mensajes (asegurando que pasamos role y text al servicio)
  const chatContext = messages.map(m => ({
    role: m.role,
    text: m.text
  }))

  const responseText = await continueChatWithGemini(chatContext)
  return { text: responseText }
})
