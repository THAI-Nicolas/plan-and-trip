<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import type { Todo, TodoInput } from '#shared/types/todo'

useHead({ title: 'Notes du voyage' })

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()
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

const FILTERS: TabsItem[] = [
  { label: 'Toutes', value: 'all' },
  { label: 'Partagées', value: 'shared' },
  { label: 'Privées', value: 'private' }
]
const GROUPS = [
  { visibility: 'shared', title: 'Partagées avec le groupe', emptyTitle: 'Pas encore de tâche partagée.' },
  { visibility: 'private', title: 'Visibles par toi seul', emptyTitle: 'Pas encore de tâche privée.' }
]
const filter = ref<Todo['visibility'] | 'all'>('all')
const newVisibility = ref<Todo['visibility']>('private')

// Une tâche ajoutée depuis la liste partagée est d'abord proposée au groupe, et inversement
watch(filter, (value) => {
  if (value !== 'all') newVisibility.value = value
})

async function onAdd(input: TodoInput) {
  await createTodo(input)
  // Sinon, la tâche ajoutée serait cachée par le filtre
  if (filter.value !== input.visibility) filter.value = 'all'
}

const groups = computed(() => GROUPS
  .filter(({ visibility }) => filter.value === 'all' || filter.value === visibility)
  .map(group => ({ ...group, todos: todos.value?.filter(({ visibility }) => visibility === group.visibility) })))

async function onToggle(todo: Todo, isDone: boolean) {
  try {
    await setTodoDone(todo, isDone)
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <section
    v-if="trip"
    class="flex max-w-2xl flex-col gap-6"
  >
    <h2 aria-live="polite">
      {{ title }}
    </h2>
    <UAlert
      v-if="error"
      color="error"
      variant="subtle"
      role="alert"
      title="Tes tâches ne s'affichent pas. Recharge la page."
    />
    <template v-else>
      <NotesTodoAddForm
        v-model:visibility="newVisibility"
        :can-share="isGroup"
        :add="onAdd"
      />
      <template v-if="isGroup">
        <UTabs
          v-model="filter"
          :items="FILTERS"
          :content="false"
          color="neutral"
        />
        <section
          v-for="group in groups"
          :key="group.visibility"
          class="flex flex-col gap-2"
        >
          <h3>{{ group.title }}</h3>
          <NotesTodoList
            :todos="group.todos"
            :trip="trip"
            :current-user-id="user?.id"
            :empty-title="group.emptyTitle"
            @toggle="onToggle"
            @edit="openEditing"
            @delete="openDeletion"
          />
        </section>
      </template>
      <NotesTodoList
        v-else
        :todos="todos"
        :trip="trip"
        :current-user-id="user?.id"
        empty-title="Pas encore de tâche."
        @toggle="onToggle"
        @edit="openEditing"
        @delete="openDeletion"
      />
      <NotesTodoSlideover
        v-if="editedTodo"
        v-model:open="isEditing"
        :todo="editedTodo"
        :can-share="isGroup && editedTodo.authorId === user?.id"
        :save="(input: TodoInput) => updateTodo(editedTodo!, input)"
      />
      <NotesTodoDeleteModal
        v-if="deletedTodo"
        v-model:open="isDeleting"
        :todo="deletedTodo"
        :is-group-todo="isGroup && deletedTodo.visibility === 'shared'"
        :remove="deleteTodo"
      />
    </template>
  </section>
</template>
