<script setup lang="ts">
import type { TripSummary } from '#shared/types/trip'

const { trip } = defineProps<{ trip: TripSummary }>()

const dates = computed(() => formatTripDates(trip) ?? 'Pas encore de dates')
const isGroup = computed(() => trip.members.length > 1)
</script>

<template>
  <UCard
    as="article"
    class="relative h-full transition-colors hover:bg-elevated/50 has-focus-visible:ring-2 has-focus-visible:ring-primary"
    :ui="{ header: 'p-0 sm:p-0', body: 'flex flex-col gap-3 sm:p-4' }"
  >
    <template #header>
      <TripCoverImage :cover="trip.cover" />
    </template>

    <div class="flex flex-col gap-1">
      <h2 class="text-base sm:text-lg">
        <!-- Le lien couvre toute la carte -->
        <NuxtLink
          :to="`/voyages/${trip.id}`"
          class="line-clamp-2 wrap-anywhere outline-none after:absolute after:inset-0"
        >
          {{ trip.name }}
        </NuxtLink>
      </h2>
      <p class="text-sm text-muted">
        {{ dates }}
      </p>
    </div>

    <div class="flex min-h-6 items-center justify-between gap-3 text-sm text-muted">
      <template v-if="isGroup">
        <span>{{ trip.members.length }} membres</span>
        <UBadge
          :label="TRIP_ROLE_LABELS[trip.role]"
          color="neutral"
          variant="soft"
        />
      </template>
      <span v-else>Voyage solo</span>
    </div>
  </UCard>
</template>
