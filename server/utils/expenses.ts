import type { H3Event } from 'h3'
import type { Expense, ExpenseInput } from '#shared/types/expense'

function createExpenseNotFoundError() {
  return createError({ statusCode: 404, message: 'Cette dépense n\'existe plus. Recharge la page.' })
}

export function readExpenseId(event: H3Event) {
  const expenseId = readUuidParam(event, 'expenseId')
  if (!expenseId) throw createExpenseNotFoundError()
  return expenseId
}

export function getExpenses(tripId: string, userId: string) {
  // spent_on en texte : le pilote en ferait une date avec un fuseau
  return sql<Expense[]>`
    SELECT
      id, label, amount_cents, category, subcategory, spent_on::text,
      booking_reference, address, notes
    FROM expenses
    WHERE trip_id = ${tripId} AND user_id = ${userId}
    ORDER BY created_at DESC
  `
}

export async function createExpense(tripId: string, userId: string, input: ExpenseInput) {
  const { label, amountCents, category, subcategory, spentOn, bookingReference, address, notes } = input

  const [expense] = await sql<[{ id: string }]>`
    INSERT INTO expenses (
      trip_id, user_id, label, amount_cents, category, subcategory, spent_on, booking_reference, address, notes
    )
    VALUES (
      ${tripId}, ${userId}, ${label}, ${amountCents}, ${category}, ${subcategory}, ${spentOn},
      ${bookingReference}, ${address}, ${notes}
    )
    RETURNING id
  `
  return expense
}

// Sans numéro de version : une dépense personnelle n'est modifiée que par son propriétaire
export async function updateExpense(tripId: string, expenseId: string, userId: string, input: ExpenseInput) {
  const { label, amountCents, category, subcategory, spentOn, bookingReference, address, notes } = input

  const { count } = await sql`
    UPDATE expenses
    SET label = ${label},
        amount_cents = ${amountCents},
        category = ${category},
        subcategory = ${subcategory},
        spent_on = ${spentOn},
        booking_reference = ${bookingReference},
        address = ${address},
        notes = ${notes},
        updated_at = now()
    WHERE id = ${expenseId} AND trip_id = ${tripId} AND user_id = ${userId}
  `
  if (count === 0) throw createExpenseNotFoundError()
}

export async function deleteExpense(tripId: string, expenseId: string, userId: string) {
  const { count } = await sql`
    DELETE FROM expenses
    WHERE id = ${expenseId} AND trip_id = ${tripId} AND user_id = ${userId}
  `
  if (count === 0) throw createExpenseNotFoundError()
}
