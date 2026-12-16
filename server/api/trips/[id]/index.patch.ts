import { tripUpdateSchema } from '#shared/schemas/trip'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateTrip')
  const input = await readValidBody(event, tripUpdateSchema)

  await updateTrip(tripId, input)
  return getTrip(tripId, user.id)
})
