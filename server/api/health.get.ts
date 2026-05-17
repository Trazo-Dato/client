// server/api/health.get.ts
import { connectDB } from '../utils/mongodb'

export default defineEventHandler(async () => {
  await connectDB()
  return { status: 'ok', message: 'MongoDB Atlas conectado', timestamp: new Date().toISOString() }
})
