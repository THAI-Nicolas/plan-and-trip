<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

defineProps<{ todos?: Todo[] }>()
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
        @toggle="$emit('toggle', todo, $event)"
        @edit="$emit('edit', todo)"
        @delete="$emit('delete', todo)"
      />
    </li>
  </ul>
  <UEmpty
    v-else-if="todos"
    title="Pas encore de tâche."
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
