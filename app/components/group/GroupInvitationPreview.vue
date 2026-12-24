<script setup lang="ts">
import type { InvitationInput, InvitationPreview } from '#shared/types/invitation'

const { invitation, join } = defineProps<{
  invitation: InvitationPreview
  join: () => Promise<{ tripId: string }>
}>()

const ROLE_DESCRIPTIONS: Record<InvitationInput['role'], string> = {
  editor: 'Tu pourras modifier le voyage et inviter d\'autres personnes.',
  viewer: 'Tu pourras voir le voyage, sans le modifier.'
}

const toast = useToast()
const isJoining = ref(false)

const tripPath = computed(() => `/voyages/${invitation.tripId}`)
const memberCount = computed(() => invitation.memberCount > 1 ? `${invitation.memberCount} membres` : '1 membre')

async function onJoin() {
  if (isJoining.value) return
  isJoining.value = true

  try {
    await join()
    toast.add({ title: 'Tu as rejoint le voyage.', color: 'success' })
    await navigateTo(tripPath.value, { replace: true })
  } catch (error) {
    toast.add({ title: getApiErrorMessage(error), color: 'error' })
  } finally {
    isJoining.value = false
  }
}
</script>

<template>
  <article class="mx-auto flex w-full max-w-xl flex-col gap-6">
    <TripCoverImage
      :cover="invitation.cover"
      sizes="(min-width: 40rem) 36rem, 100vw"
      loading="eager"
      class="h-52 rounded-lg sm:h-76"
    />
    <div class="flex flex-col gap-1">
      <p
        v-if="!invitation.isMember"
        class="text-muted wrap-anywhere"
      >
        {{ invitation.inviterName }} t'invite à rejoindre
      </p>
      <h1 class="wrap-anywhere">
        {{ invitation.tripName }}
      </h1>
      <p class="text-muted">
        {{ memberCount }}
      </p>
    </div>
    <template v-if="invitation.isMember">
      <p>Tu fais déjà partie de ce voyage.</p>
      <UButton
        :to="tripPath"
        size="lg"
        label="Ouvrir le voyage"
        class="self-start"
      />
    </template>
    <template v-else>
      <p>{{ ROLE_DESCRIPTIONS[invitation.role] }}</p>
      <UButton
        size="lg"
        label="Rejoindre le voyage"
        class="self-start"
        :loading="isJoining"
        @click="onJoin"
      />
    </template>
  </article>
</template>
