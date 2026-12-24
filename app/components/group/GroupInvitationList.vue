<script setup lang="ts">
import type { Invitation } from '#shared/types/invitation'

defineProps<{ invitations: Invitation[], canRevokeAll: boolean }>()
defineEmits<{ revoke: [invitation: Invitation] }>()
</script>

<template>
  <ul class="@container divide-y divide-default">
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
      <div class="flex gap-2">
        <UButton
          v-if="invitation.isMine || canRevokeAll"
          color="neutral"
          variant="ghost"
          class="@max-md:-ms-4"
          label="Désactiver"
          :aria-label="`Désactiver le lien ${invitation.code}`"
          @click="$emit('revoke', invitation)"
        />
        <GroupInvitationCopyButton
          :code="invitation.code"
          color="neutral"
          variant="outline"
        />
      </div>
    </li>
  </ul>
</template>
