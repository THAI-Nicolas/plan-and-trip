import { transportSchema } from '#shared/schemas/transport'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const input = await readValidBody(event, transportSchema)
  const transport = await createTransport(tripId, input)

  setResponseStatus(event, 201)
  return transport
})
