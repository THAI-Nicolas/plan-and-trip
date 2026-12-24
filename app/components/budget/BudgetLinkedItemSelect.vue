<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
import type { LinkedItem } from '#shared/types/expense'

const { items } = defineProps<{ items: ItineraryItem[] }>()

const linkedItem = defineModel<LinkedItem | null>({ required: true })

const GROUPS = [
  { type: 'step', label: 'Étapes' },
  { type: 'transport', label: 'Transports' },
  { type: 'activity', label: 'Activités' }
]

const options = computed<SelectItem[][]>(() => [
  [{ label: 'Aucun', value: null }],
  ...GROUPS
    .map(({ type, label }) => ({ type, label, items: items.filter(item => item.type === type) }))
    .filter(group => group.items.length)
    .map<SelectItem[]>(({ type, label, items }) => [
      { type: 'label', label },
      // Numérotées comme dans l'itinéraire : un voyage passe souvent deux fois par la même ville
      ...items.map(({ id, name }, index) => ({ label: type === 'step' ? `${index + 1}. ${name}` : name, value: id }))
    ])
])

const linkedId = computed({
  get: () => linkedItem.value?.id ?? null,
  set: (selectedId) => {
    const item = items.find(({ id }) => id === selectedId)
    linkedItem.value = item ? { type: item.type, id: item.id } : null
  }
})
</script>

<template>
  <USelect
    v-model="linkedId"
    :items="options"
    class="w-full"
  />
</template>
