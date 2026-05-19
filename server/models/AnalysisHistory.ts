import mongoose from 'mongoose'

const analysisHistorySchema = new mongoose.Schema({
  teacherId: { type: String, required: true, index: true },
  studentId: { type: String, required: true },
  studentName: { type: String, required: true },
  report: { type: mongoose.Schema.Types.Mixed, required: true },
  metrics: { type: mongoose.Schema.Types.Mixed, required: true },
  // Conversación posterior al análisis
  conversation: [{
    role: { type: String, enum: ['user', 'assistant'], required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }]
}, { timestamps: true })

export const AnalysisHistory = mongoose.models.AnalysisHistory
  || mongoose.model('AnalysisHistory', analysisHistorySchema)
