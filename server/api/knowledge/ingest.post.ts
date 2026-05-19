import { connectDB } from '../../utils/mongodb'
import { generateEmbedding } from '../../utils/gemini'
import { KnowledgeChunk } from '../../models/KnowledgeChunk'

export default defineEventHandler(async (event) => {
  await connectDB()
  
  // Leer los archivos subidos vía multipart/form-data
  const formData = await readMultipartFormData(event)
  
  if (!formData || formData.length === 0) {
    throw createError({ statusCode: 400, message: 'No se enviaron archivos' })
  }

  let totalChunks = 0
  const processedFiles = []

  for (const field of formData) {
    if (field.name === 'file' && field.filename && field.filename.endsWith('.md')) {
      const content = field.data.toString('utf-8')
      const fileName = field.filename

      // Dividir el archivo en fragmentos por saltos de línea dobles (robusto ante CRLF y espacios)
      const rawChunks = content.split(/\r?\n\s*\r?\n/)
      const validChunks = rawChunks.map(c => c.trim()).filter(c => c.length > 20)

      // Eliminar fragmentos antiguos del mismo archivo
      await KnowledgeChunk.deleteMany({ sourceFile: fileName })

      // Procesar cada fragmento
      for (const text of validChunks) {
        const embedding = await generateEmbedding(text)
        
        // Si el embedding es todo ceros (error/offline), saltarlo.
        if (embedding.length === 0 || (embedding[0] === 0 && embedding[1] === 0)) {
          console.warn(`Saltando fragmento de ${fileName} por error en embedding.`)
          continue
        }

        await KnowledgeChunk.create({
          sourceFile: fileName,
          content: text,
          embedding: embedding
        })
        totalChunks++
      }
      
      processedFiles.push(fileName)
    }
  }

  if (processedFiles.length === 0) {
    throw createError({ statusCode: 400, message: 'Solo se permiten archivos .md' })
  }

  return {
    success: true,
    message: `Ingesta completada. Se procesaron ${processedFiles.length} archivos y se generaron ${totalChunks} fragmentos vectorizados en la Base de Conocimiento.`,
    filesProcessed: processedFiles
  }
})
