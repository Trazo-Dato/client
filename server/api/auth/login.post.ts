import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { connectDB } from '../../utils/mongodb'
import { UserModel } from '../../utils/models'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { email, password } = await readBody(event)
  const config = useRuntimeConfig()

  const user = await UserModel.findOne({ email })
  if (!user) throw createError({ statusCode: 401, message: 'Credenciales inválidas' })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) throw createError({ statusCode: 401, message: 'Credenciales inválidas' })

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
