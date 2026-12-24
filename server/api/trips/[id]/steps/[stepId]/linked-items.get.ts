export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)

  return getStepLinkedItems(tripId, readStepId(event))
})
