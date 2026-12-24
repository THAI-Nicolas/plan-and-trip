export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)

  await excludeMember(tripId, user.id, readMemberId(event))
  return sendNoContent(event)
})
