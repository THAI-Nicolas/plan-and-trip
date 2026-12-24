<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

defineProps<{ todo: Todo }>()
defineEmits<{ toggle: [isDone: boolean] }>()
</script>

<template>
  <!-- Le texte couvre toute la ligne, plus facile à toucher que la case -->
  <UCheckbox
    :model-value="todo.isDone"
    size="xl"
    class="py-3"
    :ui="{
      wrapper: 'min-w-0 ms-3',
      label: ['font-normal wrap-anywhere after:absolute after:inset-0', todo.isDone && 'text-muted line-through']
    }"
    @update:model-value="$emit('toggle', $event === true)"
  >
    <template #label>
      {{ todo.content }}
    </template>
  </UCheckbox>
</template>
