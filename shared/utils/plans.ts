export type Plan = 'free' | 'pro'

export const PLAN_LABELS: Record<Plan, string> = {
  free: 'Gratuit',
  pro: 'Pro'
}

// Voyages dont l'utilisateur est propriétaire
export const PLAN_TRIP_LIMITS: Record<Plan, number> = {
  free: 3,
  pro: Infinity
}
