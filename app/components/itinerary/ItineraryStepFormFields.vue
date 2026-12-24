<script setup lang="ts">
import type { StepForm } from '#shared/types/step'
import { STEP_NOTES_MAX_LENGTH } from '#shared/schemas/step'

const form = defineModel<StepForm>({ required: true })
</script>

<template>
  <div class="flex flex-col gap-6">
    <UFormField
      name="place"
      label="Lieu"
      size="lg"
    >
      <ItineraryPlaceInput v-model="form.place" />
    </UFormField>

    <ItineraryDateTimeFields
      v-model="form.arrivalAt"
      name="arrivalAt"
      label="Arrivée"
      time-label="Heure d'arrivée sur place"
      optional-time
    />
    <ItineraryDateTimeFields
      v-model="form.departureAt"
      name="departureAt"
      label="Départ"
      time-label="Heure de départ sur place"
      optional-time
    />

    <UFormField
      name="notes"
      label="Notes"
      :hint="getLengthHint(form.notes, STEP_NOTES_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UTextarea
        v-model.nullable="form.notes"
        autocomplete="off"
        :rows="3"
        autoresize
        :maxrows="10"
        class="w-full"
      />
    </UFormField>
  </div>
</template>
