export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId, role } = await requireTripAccess(event, user.id)

  await deleteMessage(tripId, readUuidParam(event, 'messageId'), user.id, role)
  return sendNoContent(event)
})
