<script setup lang="ts">
const { items } = defineProps<{ label: string, items: ActionMenuItem[][] }>()

const trigger = useTemplateRef('trigger')
let openPanel: (() => void) | null = null

const menuItems = computed(() => items.map(group => group.map(({ opensPanel, onSelect, ...item }) => ({
  ...item,
  onSelect: opensPanel ? () => { openPanel = onSelect } : onSelect
}))))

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
    :items="menuItems"
    :content="{ align: 'end', onCloseAutoFocus }"
  >
    <UButton
      ref="trigger"
      icon="i-lucide-ellipsis"
      color="neutral"
      variant="ghost"
      class="-my-1 self-start"
      :aria-label="label"
    />
  </UDropdownMenu>
</template>
