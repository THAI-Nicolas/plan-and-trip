<script setup lang="ts">
const { data: trip, error } = await useTrip()

useHead({ title: () => trip.value?.name ?? 'Voyage introuvable' })

const isNotFound = computed(() => error.value?.statusCode === 404)

const requestEvent = useRequestEvent()
if (requestEvent && error.value?.statusCode) setResponseStatus(requestEvent, error.value.statusCode)
</script>

<template>
  <div
    v-if="trip"
    class="flex flex-col gap-8"
  >
    <TripHeader :trip="trip" />
    <NuxtPage />
  </div>
  <UEmpty
    v-else
    :as="{ title: 'h1' }"
    :title="isNotFound ? 'Ce voyage n\'existe pas, ou tu n\'en fais pas partie.' : 'Ce voyage ne s\'affiche pas. Recharge la page.'"
    :actions="[{ label: 'Voir mes voyages', size: 'lg', to: '/voyages' }]"
  />
</template>
