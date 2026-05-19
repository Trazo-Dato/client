import jwt from 'jsonwebtoken'
import { connectDB } from '../../utils/mongodb'
import { AnalysisHistory } from '../../models/AnalysisHistory'

export default defineEventHandler(async (event) => {
  await connectDB()
  const config = useRuntimeConfig()
  const auth = getHeader(event, 'authorization') || ''
  const token = auth.replace('Bearer ', '')
  const body = await readBody(event)

  let teacherId = 'demo'
  try {
    const decoded = jwt.verify(token, config.jwtSecret as string) as any
    teacherId = decoded.userId
  } catch { /* continúa con demo */ }

  const entry = await AnalysisHistory.create({
    teacherId,
    studentId: body.studentId,
    studentName: body.studentName,
    report: body.report,
    metrics: body.metrics,
    conversation: body.conversation || []
  })

  return { id: entry._id, success: true }
})
