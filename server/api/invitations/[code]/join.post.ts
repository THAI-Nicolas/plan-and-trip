export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const invitation = await requireInvitation(event, user.id)
  await joinTrip(user.id, invitation)

  setResponseStatus(event, 201)
  return { tripId: invitation.tripId }
})
