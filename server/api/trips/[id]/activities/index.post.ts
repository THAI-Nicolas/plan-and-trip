import { activitySchema } from '#shared/schemas/activity'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const input = await readValidBody(event, activitySchema)
  const activity = await createActivity(tripId, input)

  setResponseStatus(event, 201)
  return activity
})
