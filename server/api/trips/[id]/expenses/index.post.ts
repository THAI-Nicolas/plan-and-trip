import { expenseSchema } from '#shared/schemas/expense'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const input = await readValidBody(event, expenseSchema)
  const expense = await createExpense(tripId, user.id, input)

  setResponseStatus(event, 201)
  return expense
})
