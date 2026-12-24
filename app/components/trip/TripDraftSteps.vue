<script setup lang="ts">
import { TRIP_STEPS_MAX } from '#shared/schemas/trip'
import type { Place } from '#shared/types/place'

const DEFAULT_NIGHTS = 2

const { draft, stays } = useTripDraft()

const newPlace = ref<Place>()
const announcement = ref('')

const isFull = computed(() => draft.value.steps.length >= TRIP_STEPS_MAX)

function getDetails(index: number) {
  const stay = stays.value[index]
  // Un jour sans heure est lu en temps universel, pour ne pas changer de date
  return stay
    ? formatStepDates({ arrivalAt: stay.arrival, departureAt: stay.departure, timezone: 'UTC' })
    : draft.value.steps[index]?.place.country
}

watch(newPlace, (place) => {
  if (!place) return
  draft.value.steps.push({ place, nights: DEFAULT_NIGHTS })
  announcement.value = `${place.name}, étape ${draft.value.steps.length} ajoutée`
  newPlace.value = undefined
})

function removeStep(index: number) {
  const [removed] = draft.value.steps.splice(index, 1)
  announcement.value = `${removed?.place.name}, étape retirée`
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <ol
      v-if="draft.steps.length"
      class="flex flex-col divide-y divide-default"
    >
      <li
        v-for="(step, index) in draft.steps"
        :key="index"
        class="flex items-center gap-3 py-3 sm:gap-4"
      >
        <span class="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-inverted tabular-nums">
          {{ index + 1 }}
        </span>
        <div class="min-w-0 flex-1">
          <h3 class="truncate">
            {{ step.place.name }}
          </h3>
          <p class="truncate text-sm text-muted">
            {{ getDetails(index) }}
          </p>
        </div>
        <TripNightsInput
          v-if="draft.startsOn"
          v-model="step.nights"
          :place-name="step.place.name"
        />
        <UButton
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          :aria-label="`Retirer ${step.place.name}`"
          class="-me-2"
          @click="removeStep(index)"
        />
      </li>
    </ol>
    <!-- La clé recrée le champ après chaque étape ajoutée ou retirée : il se vide et reprend le focus -->
    <ItineraryPlaceInput
      v-if="!isFull"
      :key="draft.steps.length"
      v-model="newPlace"
      :placeholder="draft.steps.length ? 'Ajouter une autre étape' : undefined"
    />
    <p
      class="sr-only"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </div>
</template>
