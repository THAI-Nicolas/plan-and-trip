// Mêmes valeurs que la contrainte CHECK de la base
export const ACTIVITY_CATEGORIES = ['culture', 'adventure', 'relaxation'] as const

export type ActivityCategory = typeof ACTIVITY_CATEGORIES[number]

export const ACTIVITY_CATEGORY_LABELS: Record<ActivityCategory, string> = {
  culture: 'Culture',
  adventure: 'Aventure',
  relaxation: 'Détente'
}
