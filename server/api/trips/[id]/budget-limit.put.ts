import { budgetLimitSchema } from '#shared/schemas/budget-limit'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const { limitCents } = await readValidBody(event, budgetLimitSchema)

  await setBudgetLimit(tripId, user.id, limitCents)
  return sendNoContent(event)
})
