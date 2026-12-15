import { loginSchema } from '#shared/schemas/auth'

export default defineEventHandler(async (event) => {
  const input = await readValidBody(event, loginSchema)

  const ip = getClientIp(event)
  const limits = [
    { key: `login:${ip}`, max: 30, windowMinutes: 15 },
    { key: `login:${ip}:${input.email}`, max: 5, windowMinutes: 15 }
  ]
  reserveAttempt(event, limits)

  const user = await authenticateUser(input)
  // Seuls les échecs comptent
  releaseAttempt(limits)
  await startUserSession(event, user)

  return { id: user.id }
})
