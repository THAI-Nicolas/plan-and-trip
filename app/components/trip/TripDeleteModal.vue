<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{
  trip: TripDetails
  remove: () => Promise<void>
}>()

const consequence = computed(() => {
  const members = trip.members.length > 1 ? ', pour tous ses membres' : ''
  return `«\u00A0${trip.name}\u00A0» et tout son contenu seront supprimés définitivement${members}.`
})
</script>

<template>
  <UiDeleteModal
    title="Supprimer le voyage"
    :description="consequence"
    success-message="Voyage supprimé."
    :remove="remove"
    @deleted="navigateTo('/voyages')"
  >
    <UButton
      color="error"
      variant="outline"
      size="lg"
      label="Supprimer le voyage"
      class="justify-center sm:self-start"
    />
  </UiDeleteModal>
</template>
