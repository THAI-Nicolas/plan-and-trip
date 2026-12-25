<script setup lang="ts">
import type { Place } from '#shared/types/place'
import { PLACE_SEARCH_MIN_LENGTH } from '#shared/schemas/place'

const { placeholder = 'Ville, île ou région' } = defineProps<{ placeholder?: string }>()

const place = defineModel<Place>()

const { query, places, isSearching, errorMessage } = usePlaceSearch()

const getArea = ({ region, country }: Place) => [region, country].filter(Boolean).join(', ')

const message = computed(() => {
  if (errorMessage.value) return errorMessage.value
  if (isSearching.value) return 'Recherche en cours'
  if (query.value.trim().length < PLACE_SEARCH_MIN_LENGTH) return `Tape au moins ${PLACE_SEARCH_MIN_LENGTH} lettres.`
  return 'Aucun lieu trouvé. Vérifie l\'orthographe.'
})
const announcement = computed(() => {
  if (!query.value) return ''
  const count = places.value.length
  if (!count) return message.value
  return count > 1 ? `${count} lieux trouvés` : '1 lieu trouvé'
})
</script>

<template>
  <div>
    <UInputMenu
      v-model="place"
      v-model:search-term="query"
      :items="places"
      label-key="name"
      ignore-filter
      :loading="isSearching"
      icon="i-lucide-search"
      trailing-icon=""
      :placeholder="placeholder"
      autocomplete="off"
      :autofocus="!place"
      class="w-full"
      :ui="{ itemLabel: 'whitespace-normal', itemDescription: 'whitespace-normal' }"
    >
      <template #item-description="{ item }">
        {{ getArea(item) }}
      </template>
      <template #empty>
        {{ message }}
      </template>
    </UInputMenu>
    <p
      class="sr-only"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </div>
</template>
