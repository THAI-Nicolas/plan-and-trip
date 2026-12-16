<script setup lang="ts">
const { data: trip } = useTrip()
</script>

<template>
  <section class="flex flex-col gap-4">
    <h2>Itinéraire</h2>
    <p
      v-if="trip?.description"
      class="max-w-prose whitespace-pre-line wrap-anywhere"
    >
      {{ trip.description }}
    </p>
    <UEmpty title="Pas encore d'étape." />
  </section>
</template>
