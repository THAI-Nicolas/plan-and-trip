import { z } from 'zod'
import { AMOUNT_MAX_CENTS } from './expense'

const limitCents = z
  .int('Indique un montant, par exemple 1500.')
  .min(1, 'Le plafond doit dépasser 0 €.')
  .max(AMOUNT_MAX_CENTS, 'Le plafond ne peut pas dépasser un million d\'euros.')

export const newBudgetLimitSchema = z.object({ limitCents })

// Un plafond déjà fixé peut être retiré
export const budgetLimitSchema = z.object({ limitCents: limitCents.nullable() })
