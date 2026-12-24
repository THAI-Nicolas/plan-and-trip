import type { Todo } from '#shared/types/todo'

export function useTodos() {
  const path = `/api/trips/${useRoute().params.id}/todos`

  return useFetch<Todo[]>(path, { key: path })
}
