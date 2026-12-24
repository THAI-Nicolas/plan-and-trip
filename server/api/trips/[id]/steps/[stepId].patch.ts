import { stepUpdateSchema } from '#shared/schemas/step'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const stepId = readStepId(event)
  const input = await readValidBody(event, stepUpdateSchema)

  return updateStep(tripId, stepId, input)
})
