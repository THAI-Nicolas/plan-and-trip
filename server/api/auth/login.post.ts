import { loginSchema } from '#shared/schemas/auth'

export default defineEventHandler(async (event) => {
  const input = await readValidBody(event, loginSchema)
  const user = await authenticateUser(input)
  await startUserSession(event, user)

  return { id: user.id }
})
