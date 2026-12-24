export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId, role } = await requireTripAccess(event, user.id)

  await deleteTodo(tripId, readTodoId(event), user.id, role)
  return sendNoContent(event)
})
