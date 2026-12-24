export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId, role } = await requireTripAccess(event, user.id, 'invite')

  await revokeInvitation(tripId, readUuidParam(event, 'invitationId'), user.id, role)
  return sendNoContent(event)
})
