<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{ placeName: string }>()
const emit = defineEmits<{ edit: [], delete: [] }>()

const trigger = useTemplateRef('trigger')
let openPanel: (() => void) | null = null

const items: DropdownMenuItem[][] = [
  [{ label: 'Modifier', onSelect: () => { openPanel = () => emit('edit') } }],
  [{ label: 'Supprimer', color: 'error', onSelect: () => { openPanel = () => emit('delete') } }]
]

// En se fermant, un panneau rend le focus à l'élément qui l'avait à son ouverture.
// Le bouton doit donc le reprendre avant, sinon le focus part avec le menu.
function onCloseAutoFocus(event: Event) {
  if (!openPanel) return
  event.preventDefault()
  trigger.value?.$el.focus()
  openPanel()
  openPanel = null
}
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'end', onCloseAutoFocus }"
  >
    <UButton
      ref="trigger"
      icon="i-lucide-ellipsis"
      color="neutral"
      variant="ghost"
      class="-my-1 self-start"
      :aria-label="`Actions pour ${placeName}`"
    />
  </UDropdownMenu>
</template>
