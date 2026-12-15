import { registerSchema } from '#shared/schemas/auth'

export default defineEventHandler(async (event) => {
  const input = await readValidBody(event, registerSchema)
  const user = await createUser(input)
  await startUserSession(event, user)

  setResponseStatus(event, 201)
  return { id: user.id }
})
