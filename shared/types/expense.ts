import type { z } from 'zod'
import type { expenseSchema } from '../schemas/expense'
import type { ExpenseCategory } from '../utils/expense-categories'

export type ExpenseForm = Omit<ExpenseInput, 'amountCents' | 'category'> & { amountCents?: number | null, category?: ExpenseCategory }
export type ExpenseInput = z.output<typeof expenseSchema>

export type LinkedItem = NonNullable<ExpenseInput['linkedItem']>

export interface Expense extends ExpenseInput {
  id: string
  isChecked: boolean
}
