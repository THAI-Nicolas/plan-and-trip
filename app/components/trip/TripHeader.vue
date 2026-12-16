<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{ trip: TripDetails }>()

const dates = computed(() => formatTripDates(trip) ?? 'Pas encore de dates')
</script>

<template>
  <header class="flex flex-col items-start gap-3">
    <ULink
      to="/voyages"
      class="-ms-1 inline-flex items-center gap-1 text-sm font-semibold text-secondary pointer-coarse:min-h-11"
    >
      <UIcon
        name="i-lucide-chevron-left"
        class="size-4"
      />
      Mes voyages
    </ULink>
    <div class="flex flex-col gap-1">
      <h1 class="wrap-anywhere">
        {{ trip.name }}
      </h1>
      <p class="text-sm text-muted">
        {{ dates }}
      </p>
    </div>
  </header>
</template>
