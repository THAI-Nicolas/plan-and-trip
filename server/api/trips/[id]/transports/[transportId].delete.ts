export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')

  await deleteTransport(tripId, readTransportId(event))
  return sendNoContent(event)
})
