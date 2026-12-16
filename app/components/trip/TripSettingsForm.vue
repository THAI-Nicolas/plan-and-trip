<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { tripSchema } from '#shared/schemas/trip'
import type { TripDetails, TripForm, TripInput } from '#shared/types/trip'

const { trip, save } = defineProps<{
  trip: TripDetails
  save: (input: TripInput) => Promise<void>
}>()

const toast = useToast()
const form = useTemplateRef('form')
const isSaving = ref(false)

const getSavedValues = (): TripForm => ({ name: trip.name, description: trip.description, cover: trip.cover })
const state = ref(getSavedValues())
// Après un enregistrement, ou si la page reçoit une version plus récente
watch(() => trip.version, () => {
  state.value = getSavedValues()
})

async function onSubmit(event: FormSubmitEvent<TripInput>) {
  // Un deuxième envoi dans le même instant serait refusé : la version du voyage aurait déjà changé
  if (isSaving.value) return
  isSaving.value = true

  try {
    await save(event.data)
    toast.add({ title: 'Voyage enregistré.', color: 'success' })
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <UForm
    ref="form"
    :schema="tripSchema"
    :state="state"
    :validate-on="['input', 'change']"
    method="post"
    class="flex flex-col gap-6"
    @submit="onSubmit"
    @error="focusFirstError"
  >
    <TripFormFields v-model="state" />
    <UButton
      type="submit"
      size="lg"
      label="Enregistrer"
      :loading="isSaving"
      class="justify-center sm:self-start"
    />
  </UForm>
</template>
