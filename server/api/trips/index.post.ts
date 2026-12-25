import { tripCreateSchema } from '#shared/schemas/trip'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const input = await readValidBody(event, tripCreateSchema)
  const trip = await createTrip(user.id, input)

  setResponseStatus(event, 201)
  return trip
})
