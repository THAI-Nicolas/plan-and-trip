<script setup lang="ts">
import type { TripSummary } from '#shared/types/trip'

defineProps<{ trips?: TripSummary[] }>()
</script>

<template>
  <ul class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4 sm:gap-6">
    <template v-if="trips">
      <li
        v-for="trip in trips"
        :key="trip.id"
      >
        <TripCard :trip="trip" />
      </li>
    </template>
    <template v-else>
      <li
        v-for="index in 3"
        :key="index"
        aria-hidden="true"
      >
        <USkeleton class="aspect-2/1 w-full sm:aspect-3/2" />
      </li>
    </template>
  </ul>
</template>
