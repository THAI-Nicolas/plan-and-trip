import type { Todo, TodoInput } from '#shared/types/todo'

const todoColumns = sql`
  id, content, done_at IS NOT NULL AS is_done, version
`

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
