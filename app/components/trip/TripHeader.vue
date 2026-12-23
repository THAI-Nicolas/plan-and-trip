<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{ trip: TripDetails }>()

const route = useRoute()

const dates = computed(() => formatTripDates(trip) ?? 'Pas encore de dates')
const isGroup = computed(() => trip.members.length > 1)
const tripPath = computed(() => `/voyages/${trip.id}`)
const settingsPath = computed(() => `${tripPath.value}/parametres`)
// Les paramètres ne sont pas un onglet : leur lien de retour ramène au voyage
const backLink = computed(() => route.path === settingsPath.value
  ? { label: 'Retour au voyage', to: tripPath.value }
  : { label: 'Mes voyages', to: '/voyages' })
</script>

<template>
  <header class="flex flex-col items-start gap-3">
    <ULink
      :to="backLink.to"
      class="-ms-1 inline-flex items-center gap-1 font-medium text-muted hover:text-highlighted pointer-coarse:min-h-11"
    >
      <UIcon
        name="i-lucide-chevron-left"
        class="size-5"
      />
      {{ backLink.label }}
    </ULink>
    <div class="flex w-full items-end justify-between gap-4">
      <div class="flex min-w-0 flex-col gap-1">
        <h1 class="wrap-anywhere">
          {{ trip.name }}
        </h1>
        <p class="text-muted">
          {{ dates }}
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-4">
        <TripMembers
          v-if="isGroup"
          :members="trip.members"
          class="hidden sm:inline-flex"
        />
        <UTooltip
          v-if="canDo(trip.role, 'updateTrip')"
          text="Paramètres du voyage"
        >
          <UButton
            :to="settingsPath"
            icon="i-lucide-settings"
            color="neutral"
            variant="outline"
            active-variant="soft"
            size="lg"
            aria-label="Paramètres du voyage"
          />
        </UTooltip>
      </div>
    </div>
  </header>
</template>
