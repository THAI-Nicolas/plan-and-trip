import { todoUpdateSchema } from '#shared/schemas/todo'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const todoId = readTodoId(event)
  const input = await readValidBody(event, todoUpdateSchema)

  return updateTodo(tripId, todoId, user.id, input)
})
