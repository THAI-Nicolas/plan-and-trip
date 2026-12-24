<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

defineProps<{ todo: Todo }>()
defineEmits<{ toggle: [isDone: boolean], edit: [], delete: [] }>()
</script>

<template>
  <div class="flex gap-4">
    <!-- Le texte couvre toute la ligne, plus facile à toucher que la case -->
    <UCheckbox
      :model-value="todo.isDone"
      size="xl"
      class="min-w-0 flex-1"
      :ui="{
        container: 'my-3',
        wrapper: 'min-w-0 ms-3',
        label: ['py-3 font-normal wrap-anywhere after:absolute after:inset-0', todo.isDone && 'text-muted line-through']
      }"
      @update:model-value="$emit('toggle', $event === true)"
    >
      <template #label>
        {{ todo.content }}
      </template>
    </UCheckbox>
    <div class="shrink-0 py-2">
      <UiEntryMenu
        :entry-name="todo.content"
        @edit="$emit('edit')"
        @delete="$emit('delete')"
      />
    </div>
  </div>
</template>
