<script setup lang="ts">
import type { Todo, TodoInput } from '#shared/types/todo'
import { TODO_CONTENT_MAX_LENGTH, todoSchema } from '#shared/schemas/todo'

const { todo } = defineProps<{
  todo: Todo
  save: (input: TodoInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const getState = (): TodoInput => ({ content: todo.content, visibility: todo.visibility })
const state = ref(getState())

watch(isOpen, (open) => {
  if (open) state.value = getState()
})
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    title="Modifier la tâche"
    submit-label="Enregistrer"
    success-message="Tâche enregistrée."
    :schema="todoSchema"
    :state="state"
    :save="save"
  >
    <UFormField
      name="content"
      label="Tâche"
      :hint="getLengthHint(state.content, TODO_CONTENT_MAX_LENGTH)"
      size="lg"
    >
      <UInput
        v-model="state.content"
        autocomplete="off"
        autofocus
        class="w-full"
      />
    </UFormField>
  </UiFormSlideover>
</template>
