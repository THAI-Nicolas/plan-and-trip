<script setup lang="ts">
import type { TripSummary } from '#shared/types/trip'

// large : le premier voyage, sur deux colonnes. tall : son voisin, à la même hauteur.
const { trip, size = 'normal' } = defineProps<{
  trip: TripSummary
  size?: 'large' | 'tall' | 'normal'
}>()

const PHOTO_HEIGHTS = {
  large: 'h-52 sm:h-76 lg:h-88',
  tall: 'h-52 lg:h-88',
  normal: 'h-52 lg:h-60'
}

const dates = computed(() => formatTripDates(trip) ?? 'Pas encore de dates')
const isGroup = computed(() => trip.members.length > 1)
const group = computed(() => isGroup.value
  ? `${trip.members.length} membres, ${TRIP_ROLE_LABELS[trip.role].toLowerCase()}`
  : 'Voyage solo')
</script>

<template>
  <article class="group relative flex flex-col gap-3 rounded-lg outline-offset-4 outline-primary has-focus-visible:outline-2">
    <TripCoverImage
      :cover="trip.cover"
      :sizes="size === 'large' ? '(min-width: 64rem) 54rem, 100vw' : '(min-width: 64rem) 27rem, (min-width: 40rem) 50vw, 100vw'"
      :loading="size === 'normal' ? 'lazy' : 'eager'"
      class="rounded-lg"
      :class="PHOTO_HEIGHTS[size]"
    />
    <div class="flex items-start justify-between gap-4">
      <div class="flex min-w-0 flex-col gap-1">
        <h2 :class="size !== 'large' && 'text-base sm:text-lg'">
          <!-- Le lien couvre toute la carte -->
          <NuxtLink
            :to="`/voyages/${trip.id}`"
            class="line-clamp-2 wrap-anywhere underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0"
          >
            {{ trip.name }}
          </NuxtLink>
        </h2>
        <p class="text-muted">
          {{ dates }}
        </p>
        <p class="text-sm text-muted">
          {{ group }}
        </p>
      </div>
      <TripMembers
        v-if="isGroup"
        :members="trip.members"
      />
    </div>
  </article>
</template>
