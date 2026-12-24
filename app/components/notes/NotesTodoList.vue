<script setup lang="ts">
import type { Todo } from '#shared/types/todo'
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{
  todos?: Todo[]
  trip: TripDetails
  currentUserId?: string
  emptyTitle: string
}>()
defineEmits<{ toggle: [todo: Todo, isDone: boolean], edit: [todo: Todo], delete: [todo: Todo] }>()
</script>

<template>
  <ul
    v-if="todos?.length"
    class="divide-y divide-default"
  >
    <li
      v-for="todo in todos"
      :key="todo.id"
    >
      <NotesTodo
        :todo="todo"
        :members="trip.members"
        :current-user-id="currentUserId"
        :can-manage="canManageSharedTodo(trip.role, todo.authorId === currentUserId)"
        @toggle="$emit('toggle', todo, $event)"
        @edit="$emit('edit', todo)"
        @delete="$emit('delete', todo)"
      />
    </li>
  </ul>
  <UEmpty
    v-else-if="todos"
    :title="emptyTitle"
  />
  <div
    v-else
    aria-hidden="true"
    class="flex flex-col gap-3"
  >
    <USkeleton
      v-for="index in 3"
      :key="index"
      class="h-9"
    />
  </div>
</template>
