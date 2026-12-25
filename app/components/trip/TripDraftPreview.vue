<script setup lang="ts">
const { draft, stays } = useTripDraft()
const { data: user } = useCurrentUser()

const nights = computed(() => draft.value.steps.reduce((total, step) => total + step.nights, 0))
const dates = computed(() => {
  const first = stays.value[0]
  const last = stays.value.at(-1)
  if (!first || !last) return 'Pas encore de dates'
  // Des jours sans heure sont lus en temps universel, pour ne pas changer de date
  return formatTripDates({ startsAt: first.arrival, startTimezone: 'UTC', endsAt: last.departure, endTimezone: 'UTC' })
})
</script>

<template>
  <!-- Tout est déjà lu dans le formulaire : l'aperçu ne s'adresse qu'aux yeux -->
  <div
    aria-hidden="true"
    class="flex flex-col gap-3"
  >
    <TripCoverImage
      :cover="draft.cover"
      sizes="(min-width: 64rem) 36rem, 100vw"
      loading="eager"
      class="min-h-0 flex-1 rounded-lg"
    />
    <div
      class="flex flex-col gap-6 rounded-lg p-6"
      :class="user && USER_COLOR_CLASSES[user.color]"
    >
      <p class="-mb-2 line-clamp-3 pb-2 font-display text-6xl leading-none font-bold tracking-tighter text-balance wrap-anywhere">
        {{ draft.name || 'Ton voyage' }}
      </p>
      <p class="flex justify-between gap-4 font-semibold">
        {{ dates }}
        <span v-if="stays.length">{{ formatNights(nights) }}</span>
      </p>
    </div>
  </div>
</template>
