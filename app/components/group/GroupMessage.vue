<script setup lang="ts">
import type { TripMember } from '#shared/types/trip'

const { message, author } = defineProps<{
  message: MessageItem
  // Absent si la personne a quitté le voyage
  author?: TripMember
  isMine: boolean
  canDelete: boolean
}>()
defineEmits<{ delete: [] }>()
</script>

<template>
  <li
    class="group flex max-w-[88%] items-end gap-2"
    :class="[isMine && 'self-end', message.isFollowUp ? 'mt-1' : 'mt-4']"
  >
    <div
      v-if="!isMine"
      aria-hidden="true"
      class="w-8 shrink-0"
    >
      <UiUserAvatar
        v-if="author && !message.isFollowUp"
        :user="author"
      />
      <UAvatar
        v-else-if="!message.isFollowUp"
        :text="message.authorName.charAt(0).toUpperCase()"
      />
    </div>
    <div
      class="flex min-w-0 flex-col gap-1 rounded-2xl px-4 py-2.5"
      :class="isMine && author ? [USER_COLOR_CLASSES[author.color], 'rounded-br-sm'] : 'rounded-bl-sm bg-elevated text-highlighted'"
    >
      <p
        class="text-sm font-semibold wrap-anywhere"
        :class="(isMine || message.isFollowUp) && 'sr-only'"
      >
        {{ isMine ? 'Toi' : message.authorName }}
        <span
          v-if="!author"
          class="font-normal text-muted"
        >(ancien membre)</span>
      </p>
      <p class="whitespace-pre-line wrap-anywhere">
        {{ message.content }}
      </p>
      <time
        :datetime="message.sentAt"
        class="self-end text-xs"
        :class="!isMine && 'text-muted'"
      >{{ message.time }}</time>
    </div>
    <UTooltip
      v-if="canDelete"
      text="Supprimer"
    >
      <UButton
        color="neutral"
        variant="ghost"
        icon="i-lucide-trash-2"
        :aria-label="`Supprimer le message de ${message.time}`"
        class="text-muted opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
        :class="isMine && 'order-first'"
        @click="$emit('delete')"
      />
    </UTooltip>
  </li>
</template>
