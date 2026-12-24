import { ownershipTransferSchema } from '#shared/schemas/member'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'transferTrip')
  const { memberId } = await readValidBody(event, ownershipTransferSchema)

  await transferTrip(tripId, user.id, memberId)
  return sendNoContent(event)
})
