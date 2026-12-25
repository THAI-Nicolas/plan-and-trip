<script setup lang="ts">
import type { TripDetails } from '#shared/types/trip'

const { trip } = defineProps<{ trip: TripDetails }>()

const route = useRoute()

const dates = computed(() => formatTripDates(trip) ?? 'Pas encore de dates')
const isGroup = computed(() => trip.members.length > 1)
// L'onglet Groupe a déjà son propre bouton
const canInvite = computed(() => canDo(trip.role, 'invite')
  && trip.members.length < PLAN_MEMBER_LIMITS[trip.ownerPlan]
  && route.name !== 'voyages-id-groupe')
const tripPath = computed(() => `/voyages/${trip.id}`)
const settingsPath = computed(() => `${tripPath.value}/parametres`)
const backLink = computed(() => route.path === settingsPath.value
  ? { label: 'Retour au voyage', to: tripPath.value }
  : { label: 'Mes voyages', to: '/voyages' })
</script>

<template>
  <header class="grid gap-4 lg:grid-cols-[42rem_minmax(0,1fr)] lg:gap-10">
    <TripCoverImage
      :cover="trip.cover"
      sizes="(min-width: 64rem) 32rem, 100vw"
      loading="eager"
      class="h-32 rounded-lg sm:h-52 lg:order-last"
    />
    <div class="flex min-w-0 flex-col items-start gap-3">
      <UiBackLink v-bind="backLink" />
      <div class="flex flex-col gap-1">
        <h1 class="wrap-anywhere">
          {{ trip.name }}
        </h1>
        <p class="text-muted">
          {{ dates }}
        </p>
      </div>
      <div class="flex w-full items-center gap-3 lg:mt-auto">
        <TripMembers
          :members="trip.members"
          :class="isGroup && 'max-sm:hidden'"
        />
        <GroupInviteButton v-if="canInvite" />
        <UTooltip text="Paramètres du voyage">
          <UButton
            :to="settingsPath"
            icon="i-lucide-settings"
            color="neutral"
            variant="outline"
            active-variant="soft"
            size="lg"
            aria-label="Paramètres du voyage"
            class="ms-auto"
          />
        </UTooltip>
      </div>
    </div>
  </header>
</template>
