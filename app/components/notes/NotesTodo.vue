<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

defineProps<{ todo: Todo }>()
</script>

<template>
  <p
    class="py-3 wrap-anywhere"
    :class="todo.isDone && 'text-muted line-through'"
  >
    {{ todo.content }}
  </p>
</template>
