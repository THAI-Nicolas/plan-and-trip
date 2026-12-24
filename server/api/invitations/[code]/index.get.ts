export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const invitation = await requireInvitation(event, user.id)

  return getInvitationPreview(user.id, invitation)
})
