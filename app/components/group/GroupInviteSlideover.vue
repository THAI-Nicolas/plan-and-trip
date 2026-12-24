<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { invitationSchema } from '#shared/schemas/invitation'
import type { Invitation, InvitationInput } from '#shared/types/invitation'

const { create } = defineProps<{ create: (input: InvitationInput) => Promise<Invitation> }>()

const isOpen = defineModel<boolean>('open', { required: true })

const ROLE_ITEMS: { value: InvitationInput['role'], label: string, description: string }[] = [
  { value: 'editor', label: TRIP_ROLE_LABELS.editor, description: 'Modifie le voyage et peut inviter d\'autres personnes.' },
  { value: 'viewer', label: TRIP_ROLE_LABELS.viewer, description: 'Voit le voyage sans le modifier.' }
]

const toast = useToast()
const formId = useId()
const copyButton = useTemplateRef('copyButton')
const state = reactive<InvitationInput>({ role: 'editor' })
const invitation = ref<Invitation>()
const isCreating = ref(false)

watch(isOpen, (open) => {
  if (open) invitation.value = undefined
})

// Sinon, le panneau place le focus sur sa croix
function focusRole(event: Event) {
  event.preventDefault()
  document.getElementById(formId)?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus()
}

async function onSubmit(event: FormSubmitEvent<InvitationInput>) {
  if (isCreating.value) return
  isCreating.value = true

  try {
    invitation.value = await create(event.data)
    // Le bouton du formulaire disparaît : sans cela, le clavier perd sa place
    await nextTick()
    copyButton.value?.$el.focus()
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isCreating.value = false
  }
}
</script>

<template>
  <USlideover
    v-model:open="isOpen"
    title="Inviter quelqu'un"
    :content="{ onOpenAutoFocus: focusRole }"
  >
    <template #body>
      <div
        v-if="invitation"
        class="flex flex-col gap-6"
      >
        <p>
          Envoie ce lien aux personnes que tu invites. Il expire {{ formatTimeLeft(invitation.expiresAt) }}.
        </p>
        <UFormField
          label="Lien d'invitation"
          size="lg"
        >
          <UInput
            :model-value="getInvitationUrl(invitation.code)"
            readonly
            class="w-full"
          />
        </UFormField>
      </div>
      <UForm
        v-else
        :id="formId"
        :schema="invitationSchema"
        :state="state"
        method="post"
        @submit="onSubmit"
      >
        <UFormField name="role">
          <URadioGroup
            v-model="state.role"
            legend="Rôle dans le voyage"
            :items="ROLE_ITEMS"
            variant="card"
            size="lg"
          />
        </UFormField>
      </UForm>
    </template>
    <template #footer>
      <GroupInvitationCopyButton
        v-if="invitation"
        ref="copyButton"
        :code="invitation.code"
        size="lg"
        block
      />
      <UButton
        v-else
        type="submit"
        :form="formId"
        size="lg"
        label="Créer le lien"
        :loading="isCreating"
        block
      />
    </template>
  </USlideover>
</template>
