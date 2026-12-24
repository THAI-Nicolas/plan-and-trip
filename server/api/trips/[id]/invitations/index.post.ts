import { invitationSchema } from '#shared/schemas/invitation'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'invite')
  const input = await readValidBody(event, invitationSchema)
  const invitation = await createInvitation(tripId, user.id, input)

  setResponseStatus(event, 201)
  return invitation
})
