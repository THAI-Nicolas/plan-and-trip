<script setup lang="ts">
import type { TripSummary } from '#shared/types/trip'

defineProps<{ trips?: TripSummary[] }>()

// Le premier voyage est le plus proche : il est affiché en grand
const getSize = (index: number) => index === 0 ? 'large' : index === 1 ? 'tall' : 'normal'
</script>

<template>
  <ul class="grid gap-x-6 gap-y-8 sm:*:first:col-span-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
    <template v-if="trips">
      <li
        v-for="(trip, index) in trips"
        :key="trip.id"
        class="min-w-0"
      >
        <TripCard
          :trip="trip"
          :size="getSize(index)"
        />
      </li>
    </template>
    <template v-else>
      <li
        v-for="index in 2"
        :key="index"
        aria-hidden="true"
      >
        <USkeleton class="h-52 w-full rounded-lg lg:h-88" />
      </li>
    </template>
  </ul>
</template>
