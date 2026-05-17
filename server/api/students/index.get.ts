import { connectDB } from '../../utils/mongodb'
import { StudentModel, SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const students = await StudentModel.find({ teacherId }).sort({ grade: 1, name: 1 }).lean()

  const enriched = await Promise.all(students.map(async (s) => {
    const allSessions = await SessionModel.find({ studentId: s._id }).sort({ createdAt: -1 }).lean()
    const lastSession = allSessions[0] ?? null
    const avgMetrics = allSessions.length ? {
      presion: Math.round(allSessions.reduce((a, sess) => a + (sess.metrics?.presion ?? 0), 0) / allSessions.length),
      espacio: Math.round(allSessions.reduce((a, sess) => a + (sess.metrics?.espacio ?? 0), 0) / allSessions.length),
      cromatica: Math.round(allSessions.reduce((a, sess) => a + (sess.metrics?.cromatica ?? 0), 0) / allSessions.length),
      fluidez: Math.round(allSessions.reduce((a, sess) => a + (sess.metrics?.fluidez ?? 0), 0) / allSessions.length),
      cierre: Math.round(allSessions.reduce((a, sess) => a + (sess.metrics?.cierre ?? 0), 0) / allSessions.length),
    } : null
    return { ...s, lastSession, avgMetrics, totalSessions: allSessions.length }
  }))

  return enriched
})
