export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')

  await deleteActivity(tripId, readActivityId(event))
  return sendNoContent(event)
})
