import { messageSchema } from '#shared/schemas/message'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const input = await readValidBody(event, messageSchema)

  reserveAttempt(event, [{ key: `message:${user.id}`, max: 30, windowMinutes: 1 }], 'Tu envoies trop de messages.')
  const message = await createMessage(tripId, user.id, input)

  setResponseStatus(event, 201)
  return message
})
