import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { connectDB } from '../../utils/mongodb'
import { UserModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { email, password, name } = await readBody(event)
  const config = useRuntimeConfig()

  const exists = await UserModel.findOne({ email })
  if (exists) throw createError({ statusCode: 409, message: 'Email ya registrado' })

  const hashed = await bcrypt.hash(password, 10)
  const user = await UserModel.create({ email, password: hashed, name })
  const token = jwt.sign(
    { userId: user._id.toString(), role: user.role },
    config.jwtSecret as string,
    { expiresIn: '7d' }
  )

  return {
    token,
    user: { _id: user._id.toString(), email: user.email, name: user.name, role: user.role }
  }
})
