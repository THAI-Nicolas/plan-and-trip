import type { H3Event } from 'h3'
import type { Todo, TodoInput, TodoUpdateInput } from '#shared/types/todo'

function createTodoNotFoundError() {
  return createError({ statusCode: 404, message: 'Cette tâche n\'existe plus. Recharge la page.' })
}

export function readTodoId(event: H3Event) {
  const todoId = readUuidParam(event, 'todoId')
  if (!todoId) throw createTodoNotFoundError()
  return todoId
}

// Une tâche privée n'existe que pour son auteur
function isVisibleTo(userId: string) {
  return sql`(visibility = 'shared' OR author_id = ${userId})`
}

export function getTodos(tripId: string, userId: string) {
  return sql<Todo[]>`
    SELECT
      todos.id, content, visibility, version,
      author_id, author.display_name AS author_name,
      done_at IS NOT NULL AS is_done, done_by AS done_by_id, checker.display_name AS done_by_name
    FROM todos
    JOIN users AS author ON author.id = author_id
    LEFT JOIN users AS checker ON checker.id = done_by
    WHERE trip_id = ${tripId} AND ${isVisibleTo(userId)}
    ORDER BY todos.created_at DESC
  `
}

export async function createTodo(tripId: string, userId: string, { content, visibility }: TodoInput) {
  const [todo] = await sql<[{ id: string }]>`
    INSERT INTO todos (trip_id, author_id, content, visibility)
    VALUES (${tripId}, ${userId}, ${content}, ${visibility})
    RETURNING id
  `
  return todo
}

async function requireManageableTodo(tripId: string, todoId: string, userId: string, role: TripRole) {
  const [todo] = await sql<Pick<Todo, 'authorId' | 'visibility'>[]>`
    SELECT author_id, visibility
    FROM todos
    WHERE id = ${todoId} AND trip_id = ${tripId} AND ${isVisibleTo(userId)}
  `
  if (!todo) throw createTodoNotFoundError()
  if (!canManageSharedTodo(role, todo.authorId === userId)) throw createRoleError()
  return todo
}

export async function updateTodo(tripId: string, todoId: string, userId: string, role: TripRole, { content, visibility, version }: TodoUpdateInput) {
  const todo = await requireManageableTodo(tripId, todoId, userId, role)

  // Rendue privée par un autre, la tâche disparaîtrait pour tous sauf son auteur
  if (visibility !== todo.visibility && todo.authorId !== userId) {
    throw createError({ statusCode: 403, message: 'Seule la personne qui a ajouté cette tâche peut la rendre privée.' })
  }

  const { count } = await sql`
    UPDATE todos
    SET content = ${content}, visibility = ${visibility}, version = version + 1, updated_at = now()
    WHERE id = ${todoId} AND version = ${version}
  `
  if (count === 0) throw createConflictError()
}

export async function deleteTodo(tripId: string, todoId: string, userId: string, role: TripRole) {
  await requireManageableTodo(tripId, todoId, userId, role)

  const { count } = await sql`DELETE FROM todos WHERE id = ${todoId} AND ${isVisibleTo(userId)}`
  if (count === 0) throw createTodoNotFoundError()
}

// Sans numéro de version : cocher ne change pas le texte, et le dernier clic l'emporte
export async function setTodoDone(tripId: string, todoId: string, userId: string, isDone: boolean) {
  const { count } = await sql`
    UPDATE todos
    SET done_by = ${isDone ? userId : null}, done_at = ${isDone ? sql`now()` : null}
    WHERE id = ${todoId} AND trip_id = ${tripId} AND ${isVisibleTo(userId)}
  `
  if (count === 0) throw createTodoNotFoundError()
}
