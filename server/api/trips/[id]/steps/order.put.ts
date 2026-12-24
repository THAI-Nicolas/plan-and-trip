import { stepOrderSchema } from '#shared/schemas/step'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'updateItinerary')
  const input = await readValidBody(event, stepOrderSchema)

  await reorderSteps(tripId, input)
  return sendNoContent(event)
})
