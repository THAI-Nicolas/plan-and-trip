<script setup lang="ts">
import type { Step, StepForm, StepInput } from '#shared/types/step'
import { stepSchema } from '#shared/schemas/step'

const { step, suggestedArrival = null } = defineProps<{
  step?: Step
  suggestedArrival?: string | null
  save: (input: StepInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const texts = computed(() => step
  ? { title: 'Modifier l\'étape', submitLabel: 'Enregistrer', successMessage: 'Étape enregistrée.' }
  : { title: 'Ajouter une étape', submitLabel: 'Ajouter l\'étape', successMessage: 'Étape ajoutée.' })

function createForm(): StepForm {
  if (!step) return { place: undefined, arrivalAt: suggestedArrival, departureAt: null, notes: null }

  const { placeName, country, latitude, longitude, timezone, arrivalAt, departureAt, hasArrivalTime, hasDepartureTime, notes } = step
  return {
    place: { name: placeName, region: null, country, latitude, longitude },
    arrivalAt: arrivalAt && (hasArrivalTime ? toLocalDateTime : getLocalDay)(arrivalAt, timezone),
    departureAt: departureAt && (hasDepartureTime ? toLocalDateTime : getLocalDay)(departureAt, timezone),
    notes
  }
}
const state = ref(createForm())

// Une étape modifiée repart de ses valeurs enregistrées. Un ajout garde sa saisie si le panneau est fermé par erreur
watch(isOpen, (open) => {
  if (open && step) state.value = createForm()
})

// La date proposée suit l'itinéraire, sauf si elle a été changée dans le panneau
watch(() => suggestedArrival, (arrival, previousArrival) => {
  if (!step && state.value.arrivalAt === previousArrival) state.value.arrivalAt = arrival
})

function onSaved() {
  if (!step) state.value = createForm()
}
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    v-bind="texts"
    :schema="stepSchema"
    :state="state"
    :save="save"
    @saved="onSaved"
  >
    <ItineraryStepFormFields v-model="state" />
  </UiFormSlideover>
</template>
