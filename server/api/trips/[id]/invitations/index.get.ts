// Réservé aux membres qui peuvent inviter : un lecteur pourrait se servir d'un lien d'éditeur pour gagner des droits
export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id, 'invite')

  return getActiveInvitations(tripId, user.id)
})
