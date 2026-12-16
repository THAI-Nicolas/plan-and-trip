import { profileSchema } from '#shared/schemas/profile'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const input = await readValidBody(event, profileSchema)
  return updateProfile(user.id, input)
})
