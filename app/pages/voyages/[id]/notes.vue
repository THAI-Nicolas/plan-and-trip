<script setup lang="ts">
import type { Todo, TodoInput } from '#shared/types/todo'

useHead({ title: 'Notes du voyage' })

const { data: trip } = useTrip()
const { data: todos, error, createTodo, updateTodo, deleteTodo, setTodoDone } = useTodos()

const { item: editedTodo, isOpen: isEditing, open: openEditing } = usePanel<Todo>()
const { item: deletedTodo, isOpen: isDeleting, open: openDeletion } = usePanel<Todo>()
const toast = useToast()

const title = computed(() => {
  if (!todos.value?.length) return 'Tâches'
  const remaining = todos.value.filter(({ isDone }) => !isDone).length
  if (!remaining) return 'Tout est fait'
  return remaining > 1 ? `${remaining} tâches à faire` : '1 tâche à faire'
})
const isGroup = computed(() => !!trip.value && trip.value.members.length > 1)

async function onToggle(todo: Todo, isDone: boolean) {
  try {
    await setTodoDone(todo, isDone)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <section class="flex max-w-2xl flex-col gap-4">
    <div class="flex flex-col gap-1">
      <h2 aria-live="polite">
        {{ title }}
      </h2>
      <p
        v-if="isGroup"
        class="text-muted"
      >
        Toi seul vois cette liste.
      </p>
    </div>
    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Tes tâches ne s'affichent pas. Recharge la page."
    />
    <template v-else>
      <NotesTodoAddForm :add="createTodo" />
      <NotesTodoList
        :todos="todos"
        @toggle="onToggle"
        @edit="openEditing"
        @delete="openDeletion"
      />
      <NotesTodoSlideover
        v-if="editedTodo"
        v-model:open="isEditing"
        :todo="editedTodo"
        :save="(input: TodoInput) => updateTodo(editedTodo!, input)"
      />
      <NotesTodoDeleteModal
        v-if="deletedTodo"
        v-model:open="isDeleting"
        :todo="deletedTodo"
        :remove="deleteTodo"
      />
    </template>
  </section>
</template>
