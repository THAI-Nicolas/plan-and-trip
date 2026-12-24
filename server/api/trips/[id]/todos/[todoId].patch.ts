import { todoUpdateSchema } from '#shared/schemas/todo'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId, role } = await requireTripAccess(event, user.id)
  const todoId = readTodoId(event)
  const input = await readValidBody(event, todoUpdateSchema)

  await updateTodo(tripId, todoId, user.id, role, input)
  return sendNoContent(event)
})
