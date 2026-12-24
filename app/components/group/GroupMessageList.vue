<script setup lang="ts">
import type { Message } from '#shared/types/message'
import type { TripMember } from '#shared/types/trip'

const { messages, members } = defineProps<{
  messages: Message[]
  members: TripMember[]
  currentUserId?: string
  currentRole: TripRole
}>()
defineEmits<{ delete: [message: Message] }>()

const { timeZone } = Intl.DateTimeFormat().resolvedOptions()

const days = computed(() => groupMessagesByDay(messages, timeZone))
const membersById = computed(() => new Map(members.map(member => [member.id, member])))
</script>

<template>
  <div>
    <div
      v-for="day in days"
      :key="day.label"
      class="not-first:mt-6"
    >
      <p class="text-center text-sm text-muted">
        {{ day.label }}
      </p>
      <ul class="flex flex-col">
        <GroupMessage
          v-for="message in day.messages"
          :key="message.id"
          :message="message"
          :author="membersById.get(message.authorId)"
          :is-mine="message.authorId === currentUserId"
          :can-delete="canDeleteMessage(currentRole, message.authorId === currentUserId, membersById.get(message.authorId)?.role)"
          @delete="$emit('delete', message)"
        />
      </ul>
    </div>
  </div>
</template>
