import { emailChangeSchema } from '#shared/schemas/profile'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { email, currentPassword } = await readValidBody(event, emailChangeSchema)

  await confirmPassword(event, user.id, currentPassword)
  await updateEmail(user.id, email)

  return { email }
})
