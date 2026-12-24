export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)

  await leaveTrip(tripId, user.id)
  return sendNoContent(event)
})
