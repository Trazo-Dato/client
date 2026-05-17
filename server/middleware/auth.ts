import jwt from 'jsonwebtoken'

const PROTECTED = ['/api/students', '/api/sessions', '/api/grades', '/api/ai']

export default defineEventHandler((event) => {
  const url = getRequestURL(event).pathname
  const needsAuth = PROTECTED.some(p => url.startsWith(p))
  if (!needsAuth) return

  const authHeader = getRequestHeader(event, 'authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    throw createError({ statusCode: 401, message: 'Token de autenticación requerido' })
  }

  const config = useRuntimeConfig()
  try {
    const payload = jwt.verify(authHeader.slice(7), config.jwtSecret as string) as {
      userId: string
      role: string
    }
    event.context.userId = payload.userId
    event.context.role = payload.role
  } catch {
    throw createError({ statusCode: 401, message: 'Token inválido o expirado' })
  }
})
