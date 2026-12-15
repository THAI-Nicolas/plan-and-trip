import { registerSchema } from '#shared/schemas/auth'

export default defineEventHandler(async (event) => {
  const input = await readValidBody(event, registerSchema)

  const limits = [{ key: `register:${getClientIp(event)}`, max: 10, windowMinutes: 60 }]
  reserveAttempt(event, limits, 'Trop de comptes créés.')

  const user = await createUser(input).catch((error) => {
    // Seuls les comptes réellement créés comptent
    releaseAttempt(limits)
    throw error
  })
  await startUserSession(event, user)

  setResponseStatus(event, 201)
  return { id: user.id }
})
