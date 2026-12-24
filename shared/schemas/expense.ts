import { z } from 'zod'
import { EXPENSE_CATEGORIES, getSubcategoryLabels } from '../utils/expense-categories'
import { optionalText } from './text'
import { OUTDATED_PAGE } from './version'

export const EXPENSE_LABEL_MAX_LENGTH = 100
export const EXPENSE_REFERENCE_MAX_LENGTH = 100
export const EXPENSE_ADDRESS_MAX_LENGTH = 200
export const EXPENSE_NOTES_MAX_LENGTH = 1000
// La base enregistre un entier : un million d'euros reste loin de sa limite
export const AMOUNT_MAX_CENTS = 100_000_000

export const ITINERARY_ITEM_TYPES = ['step', 'transport', 'activity'] as const

const INVALID_DATE = 'Indique une date valide.'

export const expenseSchema = z
  .object({
    label: z
      .string('Indique le nom de la dépense.')
      .trim()
      .min(1, 'Indique le nom de la dépense.')
      .max(EXPENSE_LABEL_MAX_LENGTH, `Le nom ne peut pas dépasser ${EXPENSE_LABEL_MAX_LENGTH} caractères.`),
    amountCents: z
      .int('Indique un montant, par exemple 49,90.')
      .min(0, 'Le montant ne peut pas être négatif.')
      .max(AMOUNT_MAX_CENTS, 'Le montant ne peut pas dépasser un million d\'euros.'),
    category: z.enum(EXPENSE_CATEGORIES, 'Choisis une catégorie.'),
    subcategory: z.string('Choisis un type.').nullable(),
    spentOn: z.iso.date(INVALID_DATE).refine(date => date >= '2000' && date < '2100', INVALID_DATE).nullable(),
    linkedItem: z.object({ type: z.enum(ITINERARY_ITEM_TYPES, OUTDATED_PAGE), id: z.uuid(OUTDATED_PAGE) }, OUTDATED_PAGE).nullable(),
    bookingReference: optionalText(EXPENSE_REFERENCE_MAX_LENGTH),
    address: optionalText(EXPENSE_ADDRESS_MAX_LENGTH),
    notes: optionalText(EXPENSE_NOTES_MAX_LENGTH)
  })
  .refine(({ category, subcategory }) => subcategory === null || Object.hasOwn(getSubcategoryLabels(category), subcategory), {
    path: ['subcategory'],
    error: 'Ce type ne correspond pas à la catégorie.'
  })

export const expenseCheckedSchema = z.object({ isChecked: z.boolean(OUTDATED_PAGE) })
