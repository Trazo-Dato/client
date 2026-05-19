// server/utils/models.ts
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['teacher', 'admin'], default: 'teacher' },
  resetToken: { type: String },
  resetTokenExpiry: { type: Date },
}, { timestamps: true })

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 2, max: 7 },
  grade: { type: String, required: true, enum: ['maternal', 'jardin', 'transicion'] },
  group: { type: String, required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  avatarEmoji: { type: String, default: '🧒' },
}, { timestamps: true })

const sessionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  prompt: { type: String, default: 'libre' },
  canvasData: { type: String },
  metrics: {
    presion: { type: Number, default: 0 },
    espacio: { type: Number, default: 0 },
    cromatica: { type: Number, default: 0 },
    fluidez: { type: Number, default: 0 },
    cierre: { type: Number, default: 0 },
  },
  aiReport: { type: mongoose.Schema.Types.Mixed },
  duration: { type: Number, default: 0 },
  strokes: { type: Number, default: 0 },
  colorsUsed: { type: Number, default: 0 },
}, { timestamps: true })

const ovaProgressSchema = new mongoose.Schema({
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ovaId: { type: Number, required: true, min: 1, max: 3 },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
  score: { type: Number },
}, { timestamps: true })

ovaProgressSchema.index({ teacherId: 1, ovaId: 1 }, { unique: true })

const ovaSessionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ovaId: { type: Number, required: true, min: 1, max: 3 },
  action: { type: String, required: true },
  score: { type: Number },
  points: { type: Number },
  quizLevel: { type: String },
  metrics: { type: mongoose.Schema.Types.Mixed },
  studentName: { type: String },
}, { timestamps: true })

export const UserModel = mongoose.models.User || mongoose.model('User', userSchema)
export const StudentModel = mongoose.models.Student || mongoose.model('Student', studentSchema)
export const SessionModel = mongoose.models.Session || mongoose.model('Session', sessionSchema)
export const OvaProgressModel = mongoose.models.OvaProgress || mongoose.model('OvaProgress', ovaProgressSchema)
export const OvaSessionModel = mongoose.models.OvaSession || mongoose.model('OvaSession', ovaSessionSchema)
