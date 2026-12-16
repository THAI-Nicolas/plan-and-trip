import { passwordChangeSchema } from '#shared/schemas/profile'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { currentPassword, newPassword } = await readValidBody(event, passwordChangeSchema)

  await confirmPassword(event, user.id, currentPassword)
  const updatedUser = await updatePassword(user.id, newPassword)
  // Toutes les sessions viennent d'être fermées : on rouvre celle de cet appareil
  await startUserSession(event, updatedUser)

  return sendNoContent(event)
})
