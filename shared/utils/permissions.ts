// Mêmes valeurs que la contrainte CHECK de la base
export type TripRole = 'owner' | 'editor' | 'viewer'

export const TRIP_ROLE_LABELS: Record<TripRole, string> = {
  owner: 'Propriétaire',
  editor: 'Éditeur',
  viewer: 'Lecteur'
}

// Voir un voyage ne demande aucun rôle précis : il suffit d'en être membre
const ALLOWED_ROLES = {
  updateTrip: ['owner', 'editor'],
  deleteTrip: ['owner'],
  transferTrip: ['owner'],
  updateItinerary: ['owner', 'editor'],
  invite: ['owner', 'editor'],
  revokeAnyInvitation: ['owner']
} satisfies Record<string, TripRole[]>

export type TripAction = keyof typeof ALLOWED_ROLES

export function canDo(role: TripRole, action: TripAction) {
  const roles: TripRole[] = ALLOWED_ROLES[action]
  return roles.includes(role)
}

// Changer le rôle ou exclure : le propriétaire agit sur tous les autres, un éditeur seulement sur les lecteurs
export function canManageMember(role: TripRole, memberRole: TripRole) {
  if (role === 'owner') return memberRole !== 'owner'
  return role === 'editor' && memberRole === 'viewer'
}

// Un ancien membre n'a plus de rôle : seul le propriétaire peut supprimer ses messages
export function canDeleteMessage(role: TripRole, isAuthor: boolean, authorRole?: TripRole | null) {
  return isAuthor || role === 'owner' || (role === 'editor' && authorRole === 'viewer')
}

// Une tâche partagée est commune : un lecteur ne modifie que les siennes, les autres rôles les modifient toutes
export function canManageSharedTodo(role: TripRole, isAuthor: boolean) {
  return isAuthor || role !== 'viewer'
}
