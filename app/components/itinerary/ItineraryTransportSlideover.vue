<script setup lang="ts">
import type { Step } from '#shared/types/step'
import type { TransportForm, TransportInput } from '#shared/types/transport'
import { transportSchema } from '#shared/schemas/transport'

const { steps, fromStep } = defineProps<{
  steps: Step[]
  fromStep: Step
  save: (input: TransportInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

function createForm(): TransportForm {
  const nextStep = steps[steps.findIndex(({ id }) => id === fromStep.id) + 1]
  return {
    type: undefined,
    fromStepId: fromStep.id,
    toStepId: nextStep?.id ?? null,
    departureAt: null,
    arrivalAt: null,
    reference: null,
    notes: null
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
    title="Ajouter un transport"
    submit-label="Ajouter le transport"
    success-message="Transport ajouté."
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
