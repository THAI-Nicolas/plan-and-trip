<script setup lang="ts">
defineProps<{ transportName: string }>()
const emit = defineEmits<{ edit: [], delete: [] }>()

const items: ActionMenuItem[][] = [
  [{ label: 'Modifier', opensPanel: true, onSelect: () => emit('edit') }],
  [{ label: 'Supprimer', color: 'error', opensPanel: true, onSelect: () => emit('delete') }]
]
</script>

<template>
  <UiActionMenu
    :label="`Actions pour ${transportName}`"
    :items="items"
  />
</template>
