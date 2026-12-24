export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)

  await deleteExpense(tripId, readExpenseId(event), user.id)
  return sendNoContent(event)
})
