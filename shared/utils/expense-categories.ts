import { TRANSPORT_LABELS } from './transports'

// Mêmes valeurs que les contraintes CHECK de la base
export const EXPENSE_CATEGORIES = ['transport', 'accommodation', 'food', 'activity', 'equipment', 'visa', 'insurance'] as const

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number]

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  transport: 'Transport',
  accommodation: 'Hébergement',
  food: 'Repas',
  activity: 'Activité',
  equipment: 'Équipement',
  visa: 'Visa',
  insurance: 'Assurance voyage'
}

const SUBCATEGORY_LABELS: Partial<Record<ExpenseCategory, Record<string, string>>> = {
  transport: TRANSPORT_LABELS,
  equipment: { purchase: 'À acheter', packing: 'À emporter', rental: 'Location' },
  activity: { tour: 'Visite guidée', museum: 'Musée', attraction: 'Attraction' }
}

export const getSubcategoryLabels = (category: ExpenseCategory) => SUBCATEGORY_LABELS[category] ?? {}
