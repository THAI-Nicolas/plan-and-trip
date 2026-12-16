<script setup lang="ts">
import type { FormSubmitEvent, SelectItem } from '@nuxt/ui'
import { BIO_MAX_LENGTH, profileSchema } from '#shared/schemas/profile'
import type { ProfileForm, ProfileInput } from '#shared/types/profile'

const { profile, save } = defineProps<{
  profile: ProfileInput
  save: (input: ProfileInput) => Promise<void>
}>()

const toast = useToast()
const state = reactive<ProfileForm>({ ...profile })

const transportItems: SelectItem[] = [
  { label: 'Aucun', value: null },
  ...TRANSPORT_MODES.map(mode => ({ label: TRANSPORT_LABELS[mode], value: mode }))
]

// Le compteur n'apparaît qu'à l'approche de la limite
const bioHint = computed(() => {
  const length = state.bio?.length ?? 0
  return length > BIO_MAX_LENGTH * 0.9 ? `${length}/${BIO_MAX_LENGTH}` : undefined
})

async function onSubmit(event: FormSubmitEvent<ProfileInput>) {
  try {
    await save(event.data)
    Object.assign(state, event.data)
    toast.add({ title: 'Profil enregistré.', color: 'success' })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <UForm
    :schema="profileSchema"
    :state="state"
    method="post"
    class="divide-y divide-default"
    @submit="onSubmit"
    @error="focusFirstError"
  >
    <UiFormSection title="Informations personnelles">
      <UFormField
        name="displayName"
        label="Nom affiché"
        help="Visible par les membres de tes voyages."
        size="lg"
      >
        <UInput
          v-model="state.displayName"
          autocomplete="name"
          class="w-full"
        />
      </UFormField>

      <UFormField
        name="bio"
        label="Biographie"
        :hint="bioHint"
        size="lg"
      >
        <UTextarea
          v-model.nullable="state.bio"
          autocomplete="off"
          :rows="3"
          autoresize
          :maxrows="10"
          class="w-full"
        />
      </UFormField>
    </UiFormSection>

    <UiFormSection title="Préférences de voyage">
      <UFormField
        name="favoriteDestinations"
        label="Destinations préférées"
        size="lg"
      >
        <UInput
          v-model.nullable="state.favoriteDestinations"
          autocomplete="off"
          placeholder="Japon, Pérou, Écosse"
          class="w-full"
        />
      </UFormField>

      <UFormField
        name="preferredTransport"
        label="Transport préféré"
        size="lg"
      >
        <USelect
          v-model="state.preferredTransport"
          :items="transportItems"
          class="w-full sm:w-48"
        />
      </UFormField>

      <UFormField
        name="travelStyle"
        label="Style de voyage"
        size="lg"
      >
        <UInput
          v-model.nullable="state.travelStyle"
          autocomplete="off"
          placeholder="Randonnée, petit budget"
          class="w-full"
        />
      </UFormField>
    </UiFormSection>

    <div class="grid py-6 lg:grid-cols-3 lg:gap-8">
      <UButton
        type="submit"
        size="lg"
        label="Enregistrer"
        loading-auto
        class="justify-center sm:justify-self-start lg:col-start-2"
      />
    </div>
  </UForm>
</template>
