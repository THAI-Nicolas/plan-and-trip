import { memberRoleSchema } from '#shared/schemas/member'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const input = await readValidBody(event, memberRoleSchema)

  await updateMemberRole(tripId, user.id, readMemberId(event), input)
  return sendNoContent(event)
})
