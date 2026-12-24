<script setup lang="ts">
import type { MemberRoleInput } from '#shared/types/member'
import type { TripMember } from '#shared/types/trip'

defineProps<{ members: TripMember[], currentUserId?: string, currentRole: TripRole }>()
defineEmits<{
  changeRole: [member: TripMember, role: MemberRoleInput['role']]
  transfer: [member: TripMember]
  exclude: [member: TripMember]
}>()
</script>

<template>
  <ul class="divide-y divide-default">
    <li
      v-for="member in members"
      :key="member.id"
      class="flex items-center gap-3 py-3"
    >
      <UiUserAvatar
        :user="member"
        size="lg"
        aria-hidden="true"
      />
      <div class="flex min-w-0 flex-1 flex-col">
        <p class="font-semibold text-highlighted wrap-anywhere">
          {{ member.displayName }}
          <span
            v-if="member.id === currentUserId"
            class="font-normal text-muted"
          >(toi)</span>
        </p>
        <p class="text-sm text-muted">
          {{ TRIP_ROLE_LABELS[member.role] }}
        </p>
      </div>
      <GroupMemberMenu
        v-if="canManageMember(currentRole, member.role)"
        :member="member"
        :can-transfer="canDo(currentRole, 'transferTrip')"
        @change-role="$emit('changeRole', member, $event)"
        @transfer="$emit('transfer', member)"
        @exclude="$emit('exclude', member)"
      />
    </li>
  </ul>
</template>
