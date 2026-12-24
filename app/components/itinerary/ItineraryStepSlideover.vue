<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { Step, StepForm, StepInput } from '#shared/types/step'
import { stepSchema } from '#shared/schemas/step'

const { step, save } = defineProps<{ step?: Step, save: (input: StepInput) => Promise<void> }>()

const isOpen = defineModel<boolean>('open', { required: true })

const toast = useToast()
const formId = useId()
const form = useTemplateRef('form')
const isSaving = ref(false)

const texts = computed(() => step
  ? { title: 'Modifier l\'étape', submit: 'Enregistrer', success: 'Étape enregistrée.' }
  : { title: 'Ajouter une étape', submit: 'Ajouter l\'étape', success: 'Étape ajoutée.' })

function createForm(): StepForm {
  if (!step) return { place: undefined, arrivalAt: null, departureAt: null, notes: null }

  const { placeName, country, latitude, longitude, timezone, arrivalAt, departureAt, notes } = step
  return {
    place: { name: placeName, region: null, country, latitude, longitude },
    arrivalAt: arrivalAt && toLocalDateTime(arrivalAt, timezone),
    departureAt: departureAt && toLocalDateTime(departureAt, timezone),
    notes
  }
}
const state = ref(createForm())

// Une étape modifiée repart de ses valeurs enregistrées. Un ajout garde sa saisie si le panneau est fermé par erreur
watch(isOpen, (open) => {
  if (open && step) state.value = createForm()
})

// Une date choisie sans son heure n'est pas encore une erreur : rien n'est signalé avant le premier envoi
watch(state, () => {
  if (form.value?.getErrors().length) form.value.validate({ silent: true })
}, { deep: true })

async function onSubmit(event: FormSubmitEvent<StepInput>) {
  // Deux envois dans le même instant créeraient deux étapes
  if (isSaving.value) return
  isSaving.value = true

  try {
    await save(event.data)
    isOpen.value = false
    if (!step) state.value = createForm()
    toast.add({ title: texts.value.success, color: 'success' })
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <USlideover
    v-model:open="isOpen"
    :title="texts.title"
  >
    <template #body>
      <UForm
        :id="formId"
        ref="form"
        :schema="stepSchema"
        :state="state"
        :validate-on="[]"
        method="post"
        @submit="onSubmit"
        @error="focusFirstError"
      >
        <ItineraryStepFormFields v-model="state" />
      </UForm>
    </template>
    <template #footer>
      <UButton
        type="submit"
        :form="formId"
        size="lg"
        :label="texts.submit"
        :loading="isSaving"
        block
      />
    </template>
  </USlideover>
</template>
