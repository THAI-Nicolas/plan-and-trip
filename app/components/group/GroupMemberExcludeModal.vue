<script setup lang="ts">
import type { TripMember } from '#shared/types/trip'

const { member } = defineProps<{
  member: TripMember
  exclude: (member: TripMember) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Exclure du voyage"
    :description="`${member.displayName} n'aura plus accès au voyage. Ses tâches privées et ses dépenses personnelles seront supprimées. Un nouveau lien d'invitation permettra son retour.`"
    success-message="Membre exclu."
    :remove="() => exclude(member)"
  />
</template>
