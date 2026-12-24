<script setup lang="ts">
import type { TripMember } from '#shared/types/trip'

const { member } = defineProps<{
  member: TripMember
  transfer: (member: TripMember) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Transférer la propriété"
    :description="`${member.displayName} aura tous les droits sur le voyage, dont celui de le supprimer. Tu deviendras éditeur. Les limites du voyage suivront son plan.`"
    success-message="Propriété transférée."
    :remove="() => transfer(member)"
  />
</template>
