<script setup lang="ts">
import type { Invitation } from '#shared/types/invitation'

const { invitation } = defineProps<{
  invitation: Invitation
  revoke: (invitation: Invitation) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Désactiver le lien"
    :description="`Personne ne pourra plus rejoindre le voyage avec le lien ${invitation.code}. Les membres déjà arrivés restent.`"
    success-message="Lien désactivé."
    :remove="() => revoke(invitation)"
  />
</template>
