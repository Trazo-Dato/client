import jwt from 'jsonwebtoken'
import { connectDB } from '../../utils/mongodb'
import { AnalysisHistory } from '../../models/AnalysisHistory'

export default defineEventHandler(async (event) => {
  await connectDB()
  const config = useRuntimeConfig()
  const auth = getHeader(event, 'authorization') || ''
  const token = auth.replace('Bearer ', '')

  let teacherId = 'demo'
  try {
    const decoded = jwt.verify(token, config.jwtSecret as string) as any
    teacherId = decoded.userId
  } catch { /* sin auth: devuelve vacío o demo */ }

  const history = await AnalysisHistory
    .find({ teacherId } as any)
    .sort({ createdAt: -1 })
    .limit(50)
    .lean()

  return { history }
})
