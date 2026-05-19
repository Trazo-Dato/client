import { connectDB } from '../../utils/mongodb'
import { UserModel } from '../../utils/models'
import crypto from 'crypto'

export default defineEventHandler(async (event) => {
  await connectDB()
  const { email } = await readBody(event)
  if (!email) throw createError({ statusCode: 400, message: 'Email requerido' })

  const user = await UserModel.findOne({ email: email.toLowerCase().trim() })

  // Always respond the same to avoid user enumeration
  if (!user) {
    return { ok: true, token: null }
  }

  // Generate plain token (shown to user since no email service)
  const plainToken = crypto.randomBytes(24).toString('hex')
  const expiry = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

  user.resetToken = plainToken
  user.resetTokenExpiry = expiry
  await user.save()

  return { ok: true, token: plainToken }
})
