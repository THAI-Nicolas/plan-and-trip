<script setup lang="ts">
import type { Invitation } from '#shared/types/invitation'

defineProps<{ invitations: Invitation[] }>()
</script>

<template>
  <ul class="divide-y divide-default">
    <li
      v-for="invitation in invitations"
      :key="invitation.id"
      class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3"
    >
      <div class="flex flex-col">
        <p class="font-semibold text-highlighted">
          {{ invitation.code }}
        </p>
        <p class="text-sm text-muted">
          {{ TRIP_ROLE_LABELS[invitation.role] }}, expire {{ formatTimeLeft(invitation.expiresAt) }}
        </p>
      </div>
      <GroupInvitationCopyButton
        :code="invitation.code"
        color="neutral"
        variant="outline"
      />
    </li>
  </ul>
</template>
