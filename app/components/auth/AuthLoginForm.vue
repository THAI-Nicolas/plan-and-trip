<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { loginSchema } from '#shared/schemas/auth'
import type { LoginInput } from '#shared/types/auth'

const { login } = useAuth()
const errorMessage = ref('')

const fields: AuthFormField[] = [
  {
    name: 'email',
    type: 'email',
    label: 'Adresse e-mail',
    placeholder: 'toi@exemple.fr',
    autocomplete: 'email',
    size: 'xl'
  },
  {
    name: 'password',
    type: 'password',
    label: 'Mot de passe',
    autocomplete: 'current-password',
    size: 'xl'
  }
]

async function onSubmit(event: FormSubmitEvent<LoginInput>) {
  errorMessage.value = ''
  try {
    await login(event.data)
    await navigateTo('/voyages')
  } catch (error) {
    errorMessage.value = getApiErrorMessage(error)
  }
}
</script>

<template>
  <UAuthForm
    title="Se connecter"
    :as="{ title: 'h1' }"
    method="post"
    :schema="loginSchema"
    :fields="fields"
    :submit="{ label: 'Se connecter', size: 'xl' }"
    loading-auto
    @submit="onSubmit"
  >
    <template #validation>
      <ULink
        to="/mot-de-passe-oublie"
        class="inline-block text-sm font-medium text-secondary"
      >
        Mot de passe oublié ?
      </ULink>
      <UAlert
        v-if="errorMessage"
        color="error"
        variant="subtle"
        role="alert"
        :title="errorMessage"
      />
    </template>

    <template #footer>
      Pas encore de compte ?
      <ULink
        to="/inscription"
        class="font-semibold text-secondary"
      >
        Créer un compte
      </ULink>
    </template>
  </UAuthForm>
</template>
