import { connectDB } from '../../utils/mongodb'
import { continueChatWithGemini, generateEmbedding } from '../../utils/gemini'
import { KnowledgeChunk } from '../../models/KnowledgeChunk'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { messages } = await readBody(event)
  if (!messages || !Array.isArray(messages)) {
    throw createError({ statusCode: 400, message: 'Historial de mensajes inválido' })
  }

  // Filtrar o limpiar mensajes (asegurando que pasamos role y text al servicio)
  const chatContext = messages.map(m => ({
    role: m.role,
    text: m.text
  }))

  const lastUserMessage = chatContext[chatContext.length - 1]?.text || ''

  // 1. RAG: Buscar conocimiento relevante si el último mensaje es del usuario
  try {
    const queryEmbedding = await generateEmbedding(lastUserMessage)
    
    // Si se pudo generar el embedding (no estamos offline), buscar en MongoDB Atlas
    if (queryEmbedding.length > 0 && queryEmbedding[0] !== 0) {
      // Nota: Requiere que exista un índice en Atlas llamado "vector_index"
      const relevantDocs = await KnowledgeChunk.aggregate([
        {
          $vectorSearch: {
            index: "vector_index",
            path: "embedding",
            queryVector: queryEmbedding,
            numCandidates: 10,
            limit: 2
          }
        },
        {
          $project: { content: 1, score: { $meta: "vectorSearchScore" } }
        }
      ])

      if (relevantDocs && relevantDocs.length > 0) {
        // Encontramos documentos relevantes, inyectar el contexto como un mensaje invisible del usuario
        const contextString = relevantDocs.map(d => `- ${d.content}`).join('\n\n')
        chatContext.splice(chatContext.length - 1, 0, {
          role: 'user',
          text: `[Contexto de la Base de Conocimiento RAG (Usa esta información para enriquecer tu respuesta si es útil): \n${contextString}]`
        })
      }
    }
  } catch (error) {
    console.warn('[RAG] Fallo al recuperar conocimiento, continuando sin contexto:', error)
  }

  const responseText = await continueChatWithGemini(chatContext)
  return { text: responseText }
})
