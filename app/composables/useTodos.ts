import type { Todo, TodoInput } from '#shared/types/todo'

export function useTodos() {
  const path = `/api/trips/${useRoute().params.id}/todos`
  const request = useFetch<Todo[]>(path, { key: path })

  async function createTodo(input: TodoInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  return { ...request, createTodo }
}
