import { connectDB } from '../../utils/mongodb'
import { StudentModel, SessionModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const teacherId = event.context.userId
  const students = await StudentModel.find({ teacherId }).lean()

  const gradeMap: Record<string, { grade: string; students: any[] }> = {}

  for (const student of students) {
    if (!gradeMap[student.grade]) {
      gradeMap[student.grade] = { grade: student.grade, students: [] }
    }
    const sessions = await SessionModel.find({ studentId: student._id }).sort({ createdAt: -1 }).lean()
    const avgMetrics = sessions.length ? {
      presion: Math.round(sessions.reduce((a, s) => a + (s.metrics?.presion ?? 0), 0) / sessions.length),
      espacio: Math.round(sessions.reduce((a, s) => a + (s.metrics?.espacio ?? 0), 0) / sessions.length),
      cromatica: Math.round(sessions.reduce((a, s) => a + (s.metrics?.cromatica ?? 0), 0) / sessions.length),
      fluidez: Math.round(sessions.reduce((a, s) => a + (s.metrics?.fluidez ?? 0), 0) / sessions.length),
      cierre: Math.round(sessions.reduce((a, s) => a + (s.metrics?.cierre ?? 0), 0) / sessions.length),
    } : null
    gradeMap[student.grade].students.push({
      ...student,
      avgMetrics,
      totalSessions: sessions.length,
      lastSession: sessions[0] ?? null
    })
  }

  return Object.values(gradeMap)
})
