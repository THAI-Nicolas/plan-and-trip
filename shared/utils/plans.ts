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

// Membres d'un voyage, propriétaire compris
export const PLAN_MEMBER_LIMITS: Record<Plan, number> = {
  free: 5,
  pro: Infinity
}

export type BillingPeriod = 'month' | 'year'

// Prix fictifs du plan Pro, en centimes
export const PRO_PRICES: Record<BillingPeriod, number> = {
  month: 499,
  year: 4990
}
