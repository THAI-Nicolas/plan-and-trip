import { todoDoneSchema } from '#shared/schemas/todo'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const todoId = readTodoId(event)
  const { isDone } = await readValidBody(event, todoDoneSchema)

  await setTodoDone(tripId, todoId, user.id, isDone)
  return sendNoContent(event)
})
