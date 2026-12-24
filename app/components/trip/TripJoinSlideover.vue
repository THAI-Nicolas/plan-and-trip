<script setup lang="ts">
import { invitationCodeFormSchema } from '#shared/schemas/invitation'
import type { InvitationCodeInput } from '#shared/types/invitation'

const { join } = defineProps<{ join: (input: InvitationCodeInput) => Promise<{ tripId: string }> }>()

const isOpen = defineModel<boolean>('open', { required: true })

// Gardé si le panneau est fermé par erreur
const state = ref({ code: '' })
let joinedTripId = ''

async function save(input: InvitationCodeInput) {
  const { tripId } = await join(input)
  joinedTripId = tripId
}
</script>

<template>
  <UiFormSlideover
    v-model:open="isOpen"
    title="Rejoindre avec un code"
    submit-label="Rejoindre le voyage"
    success-message="Tu as rejoint le voyage."
    :schema="invitationCodeFormSchema"
    :state="state"
    :save="save"
    @saved="navigateTo(`/voyages/${joinedTripId}`)"
  >
    <UFormField
      name="code"
      label="Code d'invitation"
      help="Tu peux aussi coller le lien reçu."
      size="lg"
    >
      <UInput
        v-model="state.code"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        autofocus
        class="w-full"
      />
    </UFormField>
  </UiFormSlideover>
</template>
