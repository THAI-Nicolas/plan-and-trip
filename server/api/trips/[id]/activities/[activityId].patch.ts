import { activityUpdateSchema } from '#shared/schemas/activity'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const activityId = readActivityId(event)
  const input = await readValidBody(event, activityUpdateSchema)

  return updateActivity(tripId, activityId, input)
})
