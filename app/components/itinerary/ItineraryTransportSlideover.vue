<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { Transport, TransportForm, TransportInput } from '#shared/types/transport'
import { transportSchema } from '#shared/schemas/transport'

const { steps, fromStep, transport } = defineProps<{
  steps: Step[]
  fromStep?: Step
  transport?: Transport
  save: (input: TransportInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const texts = computed(() => transport
  ? { title: 'Modifier le transport', submitLabel: 'Enregistrer', successMessage: 'Transport enregistré.' }
  : { title: 'Ajouter un transport', submitLabel: 'Ajouter le transport', successMessage: 'Transport ajouté.' })

function createForm(): TransportForm {
  if (transport) return createFilledForm(transport)

  const fromIndex = steps.findIndex(({ id }) => id === fromStep?.id)
  return {
    type: undefined,
    fromStepId: fromStep?.id ?? '',
    toStepId: steps[fromIndex + 1]?.id ?? null,
    departureAt: null,
    arrivalAt: null,
    reference: null,
    notes: null
  }
}

function createFilledForm({ type, fromStepId, toStepId, departureAt, arrivalAt, reference, notes }: Transport): TransportForm {
  const toLocal = (date: string | null, stepId: string) => {
    const step = steps.find(({ id }) => id === stepId)
    return date && step ? toLocalDateTime(date, step.timezone) : null
  }
  return {
    type,
    fromStepId,
    toStepId,
    departureAt: toLocal(departureAt, fromStepId),
    arrivalAt: toLocal(arrivalAt, toStepId ?? fromStepId),
    reference,
    notes
  }
}

const state = ref(createForm())

watch(isOpen, (open) => {
  if (open) state.value = createForm()
})
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    v-bind="texts"
    :schema="transportSchema"
    :state="state"
    :save="save"
  >
    <ItineraryTransportFormFields
      v-model="state"
      :steps="steps"
    />
  </UiFormSlideover>
</template>
