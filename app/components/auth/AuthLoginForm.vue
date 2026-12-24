<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { loginSchema } from '#shared/schemas/auth'
import type { LoginInput } from '#shared/types/auth'

const { login } = useAuth()
const route = useRoute()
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
    await navigateTo(getReturnPath(route.query.retour))
  } catch (error) {
    errorMessage.value = getApiErrorMessage(error)
  }
}
</script>

<template>
  <UAuthForm
    title="Se connecter"
    :description="isInvitationReturn(route.query.retour) ? 'Connecte-toi ou crée un compte pour voir ton invitation.' : undefined"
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
        :to="{ path: '/mot-de-passe-oublie', query: route.query }"
        class="inline-block text-sm font-semibold text-highlighted underline underline-offset-4"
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
        :to="{ path: '/inscription', query: route.query }"
        class="font-semibold text-highlighted underline underline-offset-4"
      >
        Créer un compte
      </ULink>
    </template>
  </UAuthForm>
</template>
