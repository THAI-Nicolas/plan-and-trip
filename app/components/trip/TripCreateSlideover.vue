<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { tripSchema } from '#shared/schemas/trip'
import type { TripForm, TripInput } from '#shared/types/trip'

const { save } = defineProps<{ save: (input: TripInput) => Promise<{ id: string }> }>()

const isOpen = defineModel<boolean>('open', { required: true })

const toast = useToast()
const formId = useId()
const form = useTemplateRef('form')
const isSaving = ref(false)

const createEmptyForm = (): TripForm => ({ name: '', description: null, cover: 'default' })
// Gardé si le panneau est fermé par erreur
const state = ref(createEmptyForm())

async function onSubmit(event: FormSubmitEvent<TripInput>) {
  // Deux envois dans le même instant créeraient deux voyages
  if (isSaving.value) return
  isSaving.value = true

  try {
    const trip = await save(event.data)
    isOpen.value = false
    state.value = createEmptyForm()
    toast.add({ title: 'Voyage créé.', color: 'success' })
    await navigateTo(`/voyages/${trip.id}`)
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
    title="Créer un voyage"
  >
    <template #body>
      <UForm
        :id="formId"
        ref="form"
        :schema="tripSchema"
        :state="state"
        :validate-on="['input', 'change']"
        method="post"
        @submit="onSubmit"
        @error="focusFirstError"
      >
        <TripFormFields
          v-model="state"
          autofocus
        />
      </UForm>
    </template>
    <template #footer>
      <UButton
        type="submit"
        :form="formId"
        size="lg"
        label="Créer le voyage"
        :loading="isSaving"
        block
      />
    </template>
  </USlideover>
</template>
