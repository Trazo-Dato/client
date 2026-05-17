// server/utils/mongodb.ts
import mongoose from 'mongoose'

let isConnected = false

export async function connectDB() {
  if (isConnected) return
  const config = useRuntimeConfig()
  await mongoose.connect(config.mongodbUri as string)
  isConnected = true
  console.log('[MongoDB] Conectado a MongoDB Atlas — db_trazo_dato')
}
