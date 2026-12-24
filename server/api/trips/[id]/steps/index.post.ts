import { stepSchema } from '#shared/schemas/step'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const input = await readValidBody(event, stepSchema)
  const step = await createStep(tripId, input)

  setResponseStatus(event, 201)
  return step
})
