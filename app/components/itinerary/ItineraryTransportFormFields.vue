<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { TransportForm } from '#shared/types/transport'
import { TRANSPORT_NOTES_MAX_LENGTH, TRANSPORT_REFERENCE_MAX_LENGTH } from '#shared/schemas/transport'

const { steps } = defineProps<{ steps: Step[] }>()

const form = defineModel<TransportForm>({ required: true })

const typeItems = TRANSPORT_MODES.map(mode => ({ label: TRANSPORT_LABELS[mode], value: mode, icon: TRANSPORT_ICONS[mode] }))
const departureItems = computed(() => steps.map(({ id, placeName }, index) => ({ label: `${index + 1}. ${placeName}`, value: id })))
const arrivalItems = computed(() => [...departureItems.value, { label: 'Sur place', value: null }])

const timeFields = computed(() => form.value.toStepId
  ? {
      start: { label: 'Départ', timeLabel: 'Heure de départ sur place' },
      end: { label: 'Arrivée', timeLabel: 'Heure d\'arrivée sur place' }
    }
  : {
      start: { label: 'Début', timeLabel: 'Heure de début sur place' },
      end: { label: 'Fin', timeLabel: 'Heure de fin sur place' }
    })
</script>

<template>
  <div class="flex flex-col gap-6">
    <UFormField
      name="type"
      label="Type"
      size="lg"
    >
      <USelect
        v-model="form.type"
        :items="typeItems"
        :icon="form.type && TRANSPORT_ICONS[form.type]"
        placeholder="Choisir"
        autofocus
        class="w-full"
      />
    </UFormField>

    <UFormField
      name="fromStepId"
      label="Étape de départ"
      size="lg"
    >
      <USelect
        v-model="form.fromStepId"
        :items="departureItems"
        class="w-full"
      />
    </UFormField>
    <UFormField
      name="toStepId"
      label="Étape d'arrivée"
      size="lg"
    >
      <USelect
        v-model="form.toStepId"
        :items="arrivalItems"
        class="w-full"
      />
    </UFormField>

    <ItineraryDateTimeFields
      v-model="form.departureAt"
      name="departureAt"
      v-bind="timeFields.start"
    />
    <ItineraryDateTimeFields
      v-model="form.arrivalAt"
      name="arrivalAt"
      v-bind="timeFields.end"
    />

    <UFormField
      name="reference"
      label="Référence"
      :hint="getLengthHint(form.reference, TRANSPORT_REFERENCE_MAX_LENGTH) ?? 'Facultatif'"
      size="lg"
    >
      <UInput
        v-model.nullable="form.reference"
        autocomplete="off"
        placeholder="Numéro de vol ou de réservation"
        class="w-full"
      />
    </UFormField>

    <UFormField
      name="notes"
      label="Notes"
      :hint="getLengthHint(form.notes, TRANSPORT_NOTES_MAX_LENGTH) ?? 'Facultatif'"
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
