import { connectDB } from '../../utils/mongodb'
import { UserModel } from '../../utils/models'
import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { token, newPassword } = await readBody(event)

  if (!token || !newPassword) {
    throw createError({ statusCode: 400, message: 'Token y nueva contraseña son requeridos' })
  }
  if (newPassword.length < 8) {
    throw createError({ statusCode: 400, message: 'La contraseña debe tener al menos 8 caracteres' })
  }

  const user = await UserModel.findOne({
    resetToken: token,
    resetTokenExpiry: { $gt: new Date() }
  })

  if (!user) {
    throw createError({ statusCode: 400, message: 'Token inválido o expirado. Solicita uno nuevo.' })
  }

  user.password = await bcrypt.hash(newPassword, 12)
  user.resetToken = undefined
  user.resetTokenExpiry = undefined
  await user.save()

  return { ok: true, message: 'Contraseña actualizada correctamente' }
})
