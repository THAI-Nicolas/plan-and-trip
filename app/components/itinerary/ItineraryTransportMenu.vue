<script setup lang="ts">
defineProps<{ transportName: string }>()
const emit = defineEmits<{ edit: [] }>()

const items: ActionMenuItem[][] = [
  [{ label: 'Modifier', opensPanel: true, onSelect: () => emit('edit') }]
]
</script>

<template>
  <UiActionMenu
    :label="`Actions pour ${transportName}`"
    :items="items"
  />
</template>
