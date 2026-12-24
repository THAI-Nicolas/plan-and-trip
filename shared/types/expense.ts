import type { z } from 'zod'
import type { expenseSchema } from '../schemas/expense'

export type ExpenseInput = z.output<typeof expenseSchema>

export interface Expense extends ExpenseInput {
  id: string
}
