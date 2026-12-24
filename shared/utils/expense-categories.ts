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
  equipment: { purchase: 'À acheter', packing: 'À emporter', rental: 'À louer' },
  activity: { tour: 'Visite guidée', museum: 'Musée', attraction: 'Attraction' }
}

export const getSubcategoryLabels = (category: ExpenseCategory) => SUBCATEGORY_LABELS[category] ?? {}

const CHECKED_LABELS: Record<string, string> = { purchase: 'Acheté', packing: 'Emporté', rental: 'Loué' }

// « Avion », « À emporter » puis « Emporté » une fois coché, ou la catégorie si le type n'est pas précisé
export function getExpenseTypeLabel({ category, subcategory, isChecked }: { category: ExpenseCategory, subcategory: string | null, isChecked: boolean }) {
  if (!subcategory) return EXPENSE_CATEGORY_LABELS[category]
  return (isChecked && CHECKED_LABELS[subcategory]) || getSubcategoryLabels(category)[subcategory]
}
