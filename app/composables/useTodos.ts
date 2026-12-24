import type { Todo, TodoInput } from '#shared/types/todo'

export function useTodos() {
  const path = `/api/trips/${useRoute().params.id}/todos`
  const request = useFetch<Todo[]>(path, { key: path })
  const { data: user } = useCurrentUser()

  async function createTodo(input: TodoInput) {
    await $fetch(path, { method: 'POST', body: input })
    await request.refresh()
  }

  async function updateTodo({ id, version }: Todo, input: TodoInput) {
    await $fetch(`${path}/${id}`, { method: 'PATCH', body: { ...input, version } })
    await request.refresh()
  }

  async function deleteTodo({ id }: Todo) {
    await $fetch(`${path}/${id}`, { method: 'DELETE' })
    await request.refresh()
  }

  // L'un après l'autre : deux clics rapides arrivent au serveur dans le bon ordre
  let lastSaving = Promise.resolve()

  async function setTodoDone({ id }: Todo, isDone: boolean) {
    const checker = isDone ? user.value : undefined
    const change = { isDone, doneById: checker?.id ?? null, doneByName: checker?.displayName ?? null }
    request.data.value = request.data.value?.map(todo => todo.id === id ? { ...todo, ...change } : todo)

    const saving = lastSaving.then(() => $fetch<undefined>(`${path}/${id}/done`, { method: 'PUT', body: { isDone } }))
    lastSaving = saving.catch(() => {})
    try {
      await saving
    } catch (error) {
      await request.refresh()
      throw error
    }
  }

  return { ...request, createTodo, updateTodo, deleteTodo, setTodoDone }
}
