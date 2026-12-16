<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { emailChangeSchema } from '#shared/schemas/profile'
import type { EmailChangeInput } from '#shared/types/profile'

const { email, save } = defineProps<{
  email: string
  save: (input: EmailChangeInput) => Promise<void>
}>()

const toast = useToast()
const form = useTemplateRef('form')
const state = reactive<EmailChangeInput>({ email, currentPassword: '' })

async function onSubmit(event: FormSubmitEvent<EmailChangeInput>) {
  try {
    await save(event.data)
    Object.assign(state, { email: event.data.email, currentPassword: '' })
    toast.add({ title: 'Adresse e-mail changée.', color: 'success' })
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  }
}
</script>

<template>
  <UiFormSection title="Adresse e-mail">
    <UForm
      ref="form"
      :schema="emailChangeSchema"
      :state="state"
      :validate-on="['input', 'change']"
      method="post"
      class="flex flex-col gap-6"
      @submit="onSubmit"
      @error="focusFirstError"
    >
      <UFormField
        name="email"
        label="Adresse e-mail"
        size="lg"
      >
        <UInput
          v-model="state.email"
          type="email"
          autocomplete="email"
          class="w-full"
        />
      </UFormField>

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

      <UButton
        type="submit"
        color="neutral"
        variant="outline"
        size="lg"
        label="Changer l'adresse e-mail"
        loading-auto
        class="justify-center sm:self-start"
      />
    </UForm>
  </UiFormSection>
</template>
