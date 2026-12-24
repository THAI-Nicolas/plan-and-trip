<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { StepForm, StepInput } from '#shared/types/step'
import { stepSchema } from '#shared/schemas/step'

const { save } = defineProps<{ save: (input: StepInput) => Promise<void> }>()

const isOpen = defineModel<boolean>('open', { required: true })

const toast = useToast()
const formId = useId()
const form = useTemplateRef('form')
const isSaving = ref(false)

const createEmptyForm = (): StepForm => ({ place: undefined, arrivalAt: null, departureAt: null, notes: null })
// Gardé si le panneau est fermé par erreur
const state = ref(createEmptyForm())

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
    state.value = createEmptyForm()
    toast.add({ title: 'Étape ajoutée.', color: 'success' })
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
    title="Ajouter une étape"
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
        label="Ajouter l'étape"
        :loading="isSaving"
        block
      />
    </template>
  </USlideover>
</template>
