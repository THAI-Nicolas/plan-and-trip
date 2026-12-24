<script setup lang="ts">
import type { MemberRoleInput } from '#shared/types/member'
import type { TripMember } from '#shared/types/trip'

const { member } = defineProps<{ member: TripMember }>()
const emit = defineEmits<{ changeRole: [role: MemberRoleInput['role']], exclude: [] }>()

const items = computed<ActionMenuItem[][]>(() => [
  [
    member.role === 'viewer'
      ? { label: 'Passer éditeur', onSelect: () => emit('changeRole', 'editor') }
      : { label: 'Passer lecteur', onSelect: () => emit('changeRole', 'viewer') }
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
