<script setup lang="ts">
import type { Message, MessageInput } from '#shared/types/message'

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()
const { data: messages, error, sendMessage, deleteMessage, refreshThread } = useMessages()
useRegularRefresh(refreshThread)
const { item: deletedMessage, isOpen: isDeleting, open: openDeletion } = usePanel<Message>()

const titleId = useId()
const thread = useTemplateRef('thread')
const hasNewMessages = ref(false)

// Dans un fil inversé, 0 est le bas et remonter donne des valeurs négatives
const isAtBottom = () => !thread.value || thread.value.scrollTop > -50

watch(() => messages.value?.at(-1)?.sentAt, (sentAt, previousSentAt) => {
  if (sentAt && previousSentAt && sentAt > previousSentAt && !isAtBottom()) hasNewMessages.value = true
})

function onScroll() {
  if (isAtBottom()) hasNewMessages.value = false
}

function showLastMessage() {
  thread.value?.scrollTo({ top: 0 })
}

async function onSend(input: MessageInput) {
  await sendMessage(input)
  showLastMessage()
}

function onShowNewMessages() {
  showLastMessage()
  // Le bouton disparaît : le focus passe au fil au lieu d'être perdu
  thread.value?.focus({ preventScroll: true })
}
</script>

<template>
  <section
    :aria-labelledby="titleId"
    class="flex flex-col gap-4"
  >
    <h2
      :id="titleId"
      class="max-lg:sr-only"
    >
      Messages
    </h2>
    <UAlert
      v-if="error && !messages"
      color="error"
      variant="subtle"
      role="alert"
      title="Les messages ne s'affichent pas. Recharge la page."
    />
    <div
      v-else
      class="flex h-[50dvh] min-h-80 flex-col rounded-lg border border-default lg:h-[60dvh]"
    >
      <div class="relative min-h-0 flex-1">
        <!-- flex-col-reverse : le fil s'ouvre et reste calé sur le dernier message, sans JavaScript -->
        <div
          ref="thread"
          role="log"
          tabindex="0"
          :aria-labelledby="titleId"
          class="flex size-full flex-col-reverse overflow-y-auto overscroll-contain rounded-lg p-4 outline-primary focus-visible:outline-2"
          @scroll.passive="onScroll"
        >
          <GroupMessageList
            v-if="trip && messages?.length"
            :messages="messages"
            :members="trip.members"
            :current-user-id="user?.id"
            :current-role="trip.role"
            class="mb-auto"
            @delete="openDeletion"
          />
          <UEmpty
            v-else-if="messages"
            variant="naked"
            title="Pas encore de message."
            class="flex-1"
          />
          <div
            v-else
            aria-hidden="true"
            class="flex flex-col gap-3"
          >
            <USkeleton class="h-14 w-2/3 rounded-2xl" />
            <USkeleton class="h-14 w-1/2 self-end rounded-2xl" />
          </div>
        </div>
        <UButton
          v-if="hasNewMessages"
          label="Nouveaux messages"
          class="absolute bottom-4 left-1/2 -translate-x-1/2"
          @click="onShowNewMessages"
        />
      </div>
      <GroupMessageForm
        :send="onSend"
        class="border-t border-default p-4"
      />
    </div>

    <GroupMessageDeleteModal
      v-if="deletedMessage"
      v-model:open="isDeleting"
      :message="deletedMessage"
      :remove="deleteMessage"
    />
  </section>
</template>
