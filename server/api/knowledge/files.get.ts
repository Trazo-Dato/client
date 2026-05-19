import { connectDB } from '../../utils/mongodb'
import { KnowledgeChunk } from '../../models/KnowledgeChunk'

export default defineEventHandler(async () => {
  await connectDB()
  try {
    // Usamos aggregate para agrupar por nombre de archivo y contar cuántos fragmentos (chunks) tiene cada uno
    const files = await KnowledgeChunk.aggregate([
      {
        $group: {
          _id: "$sourceFile",
          chunkCount: { $sum: 1 },
          lastUpdated: { $max: "$createdAt" }
        }
      },
      {
        $project: {
          _id: 0,
          filename: "$_id",
          chunkCount: 1,
          lastUpdated: 1
        }
      },
      { $sort: { lastUpdated: -1 } }
    ])

    return {
      success: true,
      files
    }
  } catch (error: any) {
    console.error('[RAG] Error listando archivos:', error)
    return {
      success: false,
      message: 'No se pudo obtener la lista de archivos',
      files: []
    }
  }
})
