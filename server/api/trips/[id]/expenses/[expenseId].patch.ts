import { expenseSchema } from '#shared/schemas/expense'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const expenseId = readExpenseId(event)
  const input = await readValidBody(event, expenseSchema)

  await updateExpense(tripId, expenseId, user.id, input)
  return sendNoContent(event)
})
