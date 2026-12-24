<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

const { todo } = defineProps<{
  todo: Todo
  isGroupTodo: boolean
  remove: (todo: Todo) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer la tâche"
    :description="`«\u00A0${todo.content}\u00A0» sera supprimée ${isGroupTodo ? 'pour tout le groupe' : 'définitivement'}.`"
    success-message="Tâche supprimée."
    :remove="() => remove(todo)"
  />
</template>
