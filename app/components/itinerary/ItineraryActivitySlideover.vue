<script setup lang="ts">
import type { Activity, ActivityForm, ActivityInput } from '#shared/types/activity'
import type { Step } from '#shared/types/step'
import { activitySchema } from '#shared/schemas/activity'

const { steps, step, activity } = defineProps<{
  steps: Step[]
  step?: Step
  activity?: Activity
  save: (input: ActivityInput) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })

const texts = computed(() => activity
  ? { title: 'Modifier l\'activité', submitLabel: 'Enregistrer', successMessage: 'Activité enregistrée.' }
  : { title: 'Ajouter une activité', submitLabel: 'Ajouter l\'activité', successMessage: 'Activité ajoutée.' })

function createForm(): ActivityForm {
  if (activity) return createFilledForm(activity)

  return {
    name: '',
    category: undefined,
    stepId: step?.id ?? '',
    startsAt: null,
    endsAt: null,
    address: null,
    notes: null
  }
}

function createFilledForm({ name, category, stepId, startsAt, endsAt, address, notes }: Activity): ActivityForm {
  const timezone = steps.find(({ id }) => id === stepId)?.timezone
  const toLocal = (date: string | null) => date && timezone ? toLocalDateTime(date, timezone) : null

  return { name, category, stepId, startsAt: toLocal(startsAt), endsAt: toLocal(endsAt), address, notes }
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
