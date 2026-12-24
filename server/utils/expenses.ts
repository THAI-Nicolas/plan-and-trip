import type { H3Event } from 'h3'
import type { Expense, ExpenseInput, LinkedItem } from '#shared/types/expense'
import postgres from 'postgres'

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
      id, label, amount_cents, category, subcategory, is_checked, spent_on::text,
      booking_reference, address, notes,
      CASE
        WHEN step_id IS NOT NULL THEN json_build_object('type', 'step', 'id', step_id)
        WHEN transport_id IS NOT NULL THEN json_build_object('type', 'transport', 'id', transport_id)
        WHEN activity_id IS NOT NULL THEN json_build_object('type', 'activity', 'id', activity_id)
      END AS linked_item
    FROM expenses
    WHERE trip_id = ${tripId} AND user_id = ${userId}
    ORDER BY created_at DESC
  `
}

function getLinkColumns({ linkedItem }: ExpenseInput) {
  const getId = (type: LinkedItem['type']) => linkedItem?.type === type ? linkedItem.id : null
  return { stepId: getId('step'), transportId: getId('transport'), activityId: getId('activity') }
}

// La base refuse un lien vers un élément supprimé, ou qui appartient à un autre voyage
function toReadableError(error: unknown) {
  const isBrokenLink = error instanceof postgres.PostgresError && /_(step|transport|activity)_id_fkey$/.test(error.constraint_name ?? '')
  if (!isBrokenLink) return error

  const message = 'Cet élément n\'est plus dans l\'itinéraire. Recharge la page.'
  return createError({ statusCode: 400, message, data: { linkedItem: [message] } })
}

export async function createExpense(tripId: string, userId: string, input: ExpenseInput) {
  const { label, amountCents, category, subcategory, spentOn, bookingReference, address, notes } = input
  const { stepId, transportId, activityId } = getLinkColumns(input)

  const [expense] = await sql<[{ id: string }]>`
    INSERT INTO expenses (
      trip_id, user_id, label, amount_cents, category, subcategory, spent_on, booking_reference, address, notes,
      step_id, transport_id, activity_id
    )
    VALUES (
      ${tripId}, ${userId}, ${label}, ${amountCents}, ${category}, ${subcategory}, ${spentOn},
      ${bookingReference}, ${address}, ${notes},
      ${stepId}, ${transportId}, ${activityId}
    )
    RETURNING id
  `.catch((error) => { throw toReadableError(error) })
  return expense
}

// Sans numéro de version : une dépense personnelle n'est modifiée que par son propriétaire
export async function updateExpense(tripId: string, expenseId: string, userId: string, input: ExpenseInput) {
  const { label, amountCents, category, subcategory, spentOn, bookingReference, address, notes } = input
  const { stepId, transportId, activityId } = getLinkColumns(input)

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
        step_id = ${stepId},
        transport_id = ${transportId},
        activity_id = ${activityId},
        updated_at = now()
    WHERE id = ${expenseId} AND trip_id = ${tripId} AND user_id = ${userId}
  `.catch((error) => { throw toReadableError(error) })
  if (count === 0) throw createExpenseNotFoundError()
}

export async function deleteExpense(tripId: string, expenseId: string, userId: string) {
  const { count } = await sql`
    DELETE FROM expenses
    WHERE id = ${expenseId} AND trip_id = ${tripId} AND user_id = ${userId}
  `
  if (count === 0) throw createExpenseNotFoundError()
}

export async function setExpenseChecked(tripId: string, expenseId: string, userId: string, isChecked: boolean) {
  const { count } = await sql`
    UPDATE expenses
    SET is_checked = ${isChecked}
    WHERE id = ${expenseId} AND trip_id = ${tripId} AND user_id = ${userId}
  `
  if (count === 0) throw createExpenseNotFoundError()
}

export async function setBudgetLimit(tripId: string, userId: string, limitCents: number | null) {
  await sql`
    UPDATE trip_members
    SET budget_limit_cents = ${limitCents}
    WHERE trip_id = ${tripId} AND user_id = ${userId}
  `
}
