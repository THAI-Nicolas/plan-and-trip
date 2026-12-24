<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { PASSWORD_MIN_LENGTH, registerSchema } from '#shared/schemas/auth'
import type { RegisterInput } from '#shared/types/auth'

const { register } = useAuth()
const { displayName, color } = useRegisterPreview()
const route = useRoute()
const errorMessage = ref('')
const form = useTemplateRef('form')

const fields: AuthFormField[] = [
  {
    name: 'displayName',
    type: 'text',
    label: 'Nom affiché',
    placeholder: 'Léa Bernard',
    autocomplete: 'name',
    size: 'xl'
  },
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
    help: `${PASSWORD_MIN_LENGTH} caractères minimum.`,
    autocomplete: 'new-password',
    size: 'xl'
  }
]

watch(() => form.value?.state.displayName, (name) => {
  displayName.value = name ?? ''
})
onBeforeUnmount(() => {
  displayName.value = ''
})

async function onSubmit(event: FormSubmitEvent<RegisterInput>) {
  errorMessage.value = ''
  try {
    await register({ ...event.data, color: color.value })
    await navigateTo(getReturnPath(route.query.retour))
  } catch (error) {
    errorMessage.value = getApiErrorMessage(error)
  }
}
</script>

<template>
  <UAuthForm
    ref="form"
    title="Créer un compte"
    :description="isInvitationReturn(route.query.retour) ? 'Tu verras ton invitation juste après.' : undefined"
    :as="{ title: 'h1' }"
    method="post"
    :schema="registerSchema"
    :fields="fields"
    :submit="{ label: 'Créer un compte', size: 'xl' }"
    loading-auto
    @submit="onSubmit"
  >
    <template
      v-if="errorMessage"
      #validation
    >
      <UAlert
        color="error"
        variant="subtle"
        role="alert"
        :title="errorMessage"
      />
    </template>

    <template #footer>
      Tu as déjà un compte ?
      <ULink
        :to="{ path: '/connexion', query: route.query }"
        class="font-semibold text-highlighted underline underline-offset-4"
      >
        Se connecter
      </ULink>
      <!-- Nouvel onglet, pour ne pas perdre la saisie en cours -->
      <p class="mt-6 short:mt-2">
        En créant un compte, tu acceptes les
        <a
          href="/conditions"
          target="_blank"
          class="text-highlighted underline underline-offset-2"
        >conditions d'utilisation</a>.
        Lis aussi la page
        <a
          href="/confidentialite"
          target="_blank"
          class="text-highlighted underline underline-offset-2"
        >Confidentialité</a>.
      </p>
    </template>
  </UAuthForm>
</template>
