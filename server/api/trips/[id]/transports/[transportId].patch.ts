import { transportUpdateSchema } from '#shared/schemas/transport'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const transportId = readTransportId(event)
  const input = await readValidBody(event, transportUpdateSchema)

  return updateTransport(tripId, transportId, input)
})
