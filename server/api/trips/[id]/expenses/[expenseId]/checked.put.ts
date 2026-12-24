import { expenseCheckedSchema } from '#shared/schemas/expense'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const expenseId = readExpenseId(event)
  const { isChecked } = await readValidBody(event, expenseCheckedSchema)

  await setExpenseChecked(tripId, expenseId, user.id, isChecked)
  return sendNoContent(event)
})
