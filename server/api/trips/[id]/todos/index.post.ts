import { todoSchema } from '#shared/schemas/todo'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const { tripId } = await requireTripAccess(event, user.id)
  const input = await readValidBody(event, todoSchema)
  const todo = await createTodo(tripId, user.id, input)

  setResponseStatus(event, 201)
  return todo
})
