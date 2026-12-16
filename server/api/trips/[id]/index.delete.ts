export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'deleteTrip')

  await deleteTrip(tripId)
  return sendNoContent(event)
})
