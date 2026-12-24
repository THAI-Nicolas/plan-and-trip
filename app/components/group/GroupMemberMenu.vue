<script setup lang="ts">
import type { MemberRoleInput } from '#shared/types/member'
import type { TripMember } from '#shared/types/trip'

const { member, canTransfer } = defineProps<{ member: TripMember, canTransfer: boolean }>()
const emit = defineEmits<{ changeRole: [role: MemberRoleInput['role']], transfer: [], exclude: [] }>()

const items = computed<ActionMenuItem[][]>(() => [
  [
    member.role === 'viewer'
      ? { label: 'Passer éditeur', onSelect: () => emit('changeRole', 'editor') }
      : { label: 'Passer lecteur', onSelect: () => emit('changeRole', 'viewer') },
    ...canTransfer ? [{ label: 'Transférer la propriété', opensPanel: true, onSelect: () => emit('transfer') }] : []
  ],
  [{ label: 'Exclure', color: 'error', opensPanel: true, onSelect: () => emit('exclude') }]
])
</script>

<template>
  <UiActionMenu
    :label="`Actions pour ${member.displayName}`"
    :items="items"
  />
</template>
