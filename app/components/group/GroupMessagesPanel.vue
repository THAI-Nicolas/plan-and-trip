<script setup lang="ts">
import type { MessageInput } from '#shared/types/message'

const { data: trip } = useTrip()
const { data: user } = useCurrentUser()
const { data: messages, error, sendMessage } = useMessages()

const titleId = useId()
const thread = useTemplateRef('thread')

async function onSend(input: MessageInput) {
  await sendMessage(input)
  // Dans un fil inversé, 0 est le bas
  thread.value?.scrollTo({ top: 0 })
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
      <!-- flex-col-reverse : le fil s'ouvre et reste calé sur le dernier message, sans JavaScript -->
      <div
        ref="thread"
        role="log"
        tabindex="0"
        :aria-labelledby="titleId"
        class="flex flex-1 flex-col-reverse overflow-y-auto overscroll-contain rounded-lg p-4 outline-primary focus-visible:outline-2"
      >
        <GroupMessageList
          v-if="messages?.length"
          :messages="messages"
          :members="trip?.members ?? []"
          :current-user-id="user?.id"
          class="mb-auto"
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
      <GroupMessageForm
        :send="onSend"
        class="border-t border-default p-4"
      />
    </div>
  </section>
</template>
