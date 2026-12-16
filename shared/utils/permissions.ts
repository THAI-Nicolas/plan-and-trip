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
  deleteTrip: ['owner']
} satisfies Record<string, TripRole[]>

export type TripAction = keyof typeof ALLOWED_ROLES

// Sert au serveur pour autoriser, et aux pages pour masquer les boutons
export function canDo(role: TripRole, action: TripAction) {
  const roles: TripRole[] = ALLOWED_ROLES[action]
  return roles.includes(role)
}
