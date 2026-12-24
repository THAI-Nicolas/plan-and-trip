<script setup lang="ts">
const { canMoveUp, canMoveDown } = defineProps<{ placeName: string, canMoveUp: boolean, canMoveDown: boolean }>()
const emit = defineEmits<{ edit: [], addActivity: [], addTransport: [], moveUp: [], moveDown: [], delete: [] }>()

const items = computed<ActionMenuItem[][]>(() => [
  [
    { label: 'Modifier', opensPanel: true, onSelect: () => emit('edit') },
    { label: 'Ajouter une activité', opensPanel: true, onSelect: () => emit('addActivity') },
    { label: 'Ajouter un transport', opensPanel: true, onSelect: () => emit('addTransport') }
  ],
  [
    { label: 'Monter', disabled: !canMoveUp, onSelect: () => emit('moveUp') },
    { label: 'Descendre', disabled: !canMoveDown, onSelect: () => emit('moveDown') }
  ],
  [{ label: 'Supprimer', color: 'error', opensPanel: true, onSelect: () => emit('delete') }]
])
</script>

<template>
  <UiActionMenu
    :label="`Actions pour ${placeName}`"
    :items="items"
  />
</template>
