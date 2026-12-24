<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{
  trip: TripDetails
  leave: () => Promise<void>
}>()

const consequence = computed(() => {
  const nextOwner = trip.role === 'owner' ? getNextOwner(trip.members) : undefined
  const transfer = nextOwner ? ` ${nextOwner.displayName} en deviendra propriétaire.` : ''
  return `Tu n'auras plus accès au voyage «\u00A0${trip.name}\u00A0».${transfer} Tes tâches privées et tes dépenses personnelles seront supprimées.`
})
</script>

<template>
  <UiDeleteModal
    title="Quitter le voyage"
    :description="consequence"
    success-message="Tu as quitté le voyage."
    :remove="leave"
    @deleted="navigateTo('/voyages')"
  >
    <UButton
      color="error"
      variant="outline"
      size="lg"
      label="Quitter le voyage"
      class="justify-center sm:self-start"
    />
  </UiDeleteModal>
</template>
