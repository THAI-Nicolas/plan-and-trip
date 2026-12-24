<script setup lang="ts">
import type { Message } from '#shared/types/message'

const { message } = defineProps<{
  message: Message
  remove: (message: Message) => Promise<void>
}>()

const isOpen = defineModel<boolean>('open', { required: true })
</script>

<template>
  <UiDeleteModal
    v-model:open="isOpen"
    title="Supprimer le message"
    description="Il disparaîtra pour tout le groupe."
    success-message="Message supprimé."
    :remove="() => remove(message)"
  >
    <template #body>
      <p class="line-clamp-3 whitespace-pre-line wrap-anywhere">
        {{ message.content }}
      </p>
    </template>
  </UiDeleteModal>
</template>
