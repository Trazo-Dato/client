import mongoose from 'mongoose'

const chunkSchema = new mongoose.Schema({
  sourceFile: { type: String, required: true },
  content: { type: String, required: true },
  // Gemini text-embedding-004 produces vectors of length 768
  embedding: { type: [Number], required: true } 
}, { timestamps: true })

export const KnowledgeChunk = mongoose.models.KnowledgeChunk || mongoose.model('KnowledgeChunk', chunkSchema)
