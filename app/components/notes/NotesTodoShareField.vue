<script setup lang="ts">
import type { Todo } from '#shared/types/todo'

const visibility = defineModel<Todo['visibility']>({ required: true })
</script>

<template>
  <UCheckbox
    :model-value="visibility === 'shared'"
    label="Partager avec le groupe"
    size="lg"
    :ui="{ root: 'items-center', label: 'pointer-coarse:py-3' }"
    @update:model-value="visibility = $event === true ? 'shared' : 'private'"
  />
</template>
