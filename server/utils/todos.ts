import type { H3Event } from 'h3'
import type { Todo, TodoInput } from '#shared/types/todo'

const todoColumns = sql`
  id, content, done_at IS NOT NULL AS is_done, version
`

function createTodoNotFoundError() {
  return createError({ statusCode: 404, message: 'Cette tâche n\'existe plus. Recharge la page.' })
}

export function readTodoId(event: H3Event) {
  const todoId = readUuidParam(event, 'todoId')
  if (!todoId) throw createTodoNotFoundError()
  return todoId
}

export function getTodos(tripId: string, userId: string) {
  return sql<Todo[]>`
    SELECT ${todoColumns}
    FROM todos
    WHERE trip_id = ${tripId} AND author_id = ${userId} AND visibility = 'private'
    ORDER BY created_at DESC
  `
}

export async function createTodo(tripId: string, userId: string, { content }: TodoInput) {
  const [todo] = await sql<[Todo]>`
    INSERT INTO todos (trip_id, author_id, content)
    VALUES (${tripId}, ${userId}, ${content})
    RETURNING ${todoColumns}
  `
  return todo
}

// Sans numéro de version : cocher ne change pas le texte, et le dernier clic l'emporte
export async function setTodoDone(tripId: string, todoId: string, userId: string, isDone: boolean) {
  const { count } = await sql`
    UPDATE todos
    SET done_by = ${isDone ? userId : null}, done_at = ${isDone ? sql`now()` : null}
    WHERE id = ${todoId} AND trip_id = ${tripId} AND author_id = ${userId}
  `
  if (count === 0) throw createTodoNotFoundError()
}
