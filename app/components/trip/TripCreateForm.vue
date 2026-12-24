<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { tripCreateSchema } from '#shared/schemas/trip'
import type { TripCreateInput } from '#shared/types/trip'

const { save } = defineProps<{ save: (input: TripCreateInput) => Promise<{ id: string }> }>()

const { draft, resetDraft } = useTripDraft()
const toast = useToast()
const form = useTemplateRef('form')
const isSaving = ref(false)

const suggestedName = computed(() => suggestTripName(draft.value.steps.map(({ place }) => place.name)))
const startHelp = computed(() => draft.value.steps.length && !draft.value.startsOn
  ? 'Avec une date, tu règles les nuits de chaque étape.'
  : undefined)

// Le nom suit les étapes tant que la personne n'a pas écrit le sien
watch(suggestedName, (name, previousName) => {
  if (!draft.value.name || draft.value.name === previousName) draft.value.name = name
})

async function onSubmit(event: FormSubmitEvent<TripCreateInput>) {
  // Deux envois dans le même instant créeraient deux voyages
  if (isSaving.value) return
  isSaving.value = true

  try {
    const { id } = await save(event.data)
    toast.add({ title: 'Voyage créé.', color: 'success' })
    // Le bouton Précédent mène à « Mes voyages », pas à un formulaire vide
    await navigateTo(`/voyages/${id}/itineraire`, { replace: true })
    resetDraft()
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
    :schema="tripCreateSchema"
    :state="draft"
    :validate-on="['input', 'change']"
    method="post"
    class="flex flex-col gap-6"
    @submit="onSubmit"
    @error="focusFirstError"
  >
    <UFormField
      name="steps"
      label="Où vas-tu ?"
      size="xl"
      :ui="{ label: 'font-display text-xl tracking-tight sm:text-2xl' }"
    >
      <TripDraftSteps />
    </UFormField>

    <div class="grid gap-6 sm:grid-cols-[2fr_3fr] sm:gap-4">
      <UFormField
        name="startsOn"
        label="Début du voyage"
        hint="Facultatif"
        :help="startHelp"
        size="lg"
      >
        <UInput
          v-model.nullable="draft.startsOn"
          type="date"
          class="w-full"
        />
      </UFormField>
      <UFormField
        name="name"
        label="Nom du voyage"
        size="lg"
      >
        <UInput
          v-model="draft.name"
          autocomplete="off"
          class="w-full"
        />
      </UFormField>
    </div>

    <TripCoverField
      v-model="draft.cover"
      compact
    />

    <div class="max-sm:sticky max-sm:bottom-0 max-sm:-mx-5 max-sm:border-t max-sm:border-default max-sm:bg-default max-sm:px-5 max-sm:pt-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <UButton
        type="submit"
        size="xl"
        label="Créer le voyage"
        :loading="isSaving"
        class="justify-center max-sm:w-full"
      />
    </div>
  </UForm>
</template>
