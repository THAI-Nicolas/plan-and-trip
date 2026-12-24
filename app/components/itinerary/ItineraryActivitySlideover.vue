<script setup lang="ts">
import type { ActivityForm, ActivityInput } from '#shared/types/activity'
import type { Step } from '#shared/types/step'
import { activitySchema } from '#shared/schemas/activity'

const { step } = defineProps<{
  steps: Step[]
  step: Step
  save: (input: ActivityInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

function createForm(): ActivityForm {
  return {
    name: '',
    category: undefined,
    stepId: step.id,
    startsAt: null,
    endsAt: null,
    address: null,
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
    title="Ajouter une activité"
    submit-label="Ajouter l'activité"
    success-message="Activité ajoutée."
    :schema="activitySchema"
    :state="state"
    :save="save"
  >
    <ItineraryActivityFormFields
      v-model="state"
      :steps="steps"
    />
  </UiFormSlideover>
</template>
