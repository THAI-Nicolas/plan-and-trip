<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { MessageInput } from '#shared/types/message'
import { MESSAGE_MAX_LENGTH, messageSchema } from '#shared/schemas/message'

const { send } = defineProps<{ send: (input: MessageInput) => Promise<void> }>()

const toast = useToast()
const form = useTemplateRef('form')
const state = reactive({ content: '' })
const isSending = ref(false)

// L'erreur disparaît dès que la saisie est corrigée
watch(state, () => {
  if (form.value?.getErrors().length) form.value.validate({ silent: true })
})

function onEnter(event: KeyboardEvent) {
  // Un clavier tactile n'a pas de touche Maj+Entrée : Entrée y garde le retour à la ligne.
  // isComposing : Entrée valide alors un caractère en cours de saisie, comme en japonais.
  if (event.shiftKey || event.isComposing || !matchMedia('(pointer: fine)').matches) return
  event.preventDefault()
  if (event.target instanceof HTMLTextAreaElement) event.target.form?.requestSubmit()
}

async function onSubmit(event: FormSubmitEvent<MessageInput>) {
  // Deux envois dans le même instant créeraient deux messages
  if (isSending.value) return
  isSending.value = true
  const sentContent = state.content

  try {
    await send(event.data)
    // Le texte tapé pendant l'envoi est le début du message suivant
    if (state.content === sentContent) state.content = ''
  } catch (error) {
    if (showApiFieldErrors(form.value, error)) return
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <!-- Sans loading-auto, le champ garde le focus : on peut envoyer plusieurs messages à la suite -->
  <UForm
    ref="form"
    :schema="messageSchema"
    :state="state"
    :validate-on="[]"
    :loading-auto="false"
    method="post"
    class="flex items-start gap-3"
    @submit="onSubmit"
    @error="focusFirstError"
  >
    <UFormField
      name="content"
      label="Nouveau message"
      :hint="getLengthHint(state.content, MESSAGE_MAX_LENGTH)"
      size="lg"
      class="min-w-0 flex-1"
    >
      <UTextarea
        v-model="state.content"
        :rows="1"
        :maxrows="5"
        autoresize
        class="w-full"
        @keydown.enter="onEnter"
      />
    </UFormField>
    <UButton
      type="submit"
      size="lg"
      label="Envoyer"
      class="mt-6"
    />
  </UForm>
</template>
