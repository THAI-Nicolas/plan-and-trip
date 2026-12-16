<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { PASSWORD_MIN_LENGTH } from '#shared/schemas/auth'
import { passwordChangeSchema } from '#shared/schemas/profile'
import type { PasswordChangeInput } from '#shared/types/profile'

const { email, save } = defineProps<{
  email: string
  save: (input: PasswordChangeInput) => Promise<void>
}>()

const toast = useToast()
const form = useTemplateRef('form')
const state = reactive<PasswordChangeInput>({ currentPassword: '', newPassword: '' })

async function onSubmit(event: FormSubmitEvent<PasswordChangeInput>) {
  try {
    await save(event.data)
    Object.assign(state, { currentPassword: '', newPassword: '' })
    toast.add({ title: 'Mot de passe changé.', color: 'success' })
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <UiFormSection
    title="Mot de passe"
    description="Changer de mot de passe déconnecte tes autres appareils."
  >
    <UForm
      ref="form"
      :schema="passwordChangeSchema"
      :state="state"
      :validate-on="['input', 'change']"
      method="post"
      class="flex flex-col gap-6"
      @submit="onSubmit"
      @error="focusFirstError"
    >
      <!-- Indique au gestionnaire de mots de passe quel compte mettre à jour -->
      <input
        type="text"
        :value="email"
        autocomplete="username"
        readonly
        hidden
      >

      <UFormField
        name="currentPassword"
        label="Mot de passe actuel"
        size="lg"
      >
        <UiPasswordInput
          v-model="state.currentPassword"
          autocomplete="current-password"
        />
      </UFormField>

      <UFormField
        name="newPassword"
        label="Nouveau mot de passe"
        :help="`${PASSWORD_MIN_LENGTH} caractères minimum.`"
        size="lg"
      >
        <UiPasswordInput
          v-model="state.newPassword"
          autocomplete="new-password"
        />
      </UFormField>

      <UButton
        type="submit"
        color="neutral"
        variant="outline"
        size="lg"
        label="Changer le mot de passe"
        loading-auto
        class="justify-center sm:self-start"
      />
    </UForm>
  </UiFormSection>
</template>
